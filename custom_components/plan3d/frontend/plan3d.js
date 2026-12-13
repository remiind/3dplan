var cp=Object.defineProperty;var hp=(s,t,e)=>t in s?cp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var _e=(s,t,e)=>hp(s,typeof t!="symbol"?t+"":t,e);var _o=globalThis,xo=_o.ShadowRoot&&(_o.ShadyCSS===void 0||_o.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tl=Symbol(),iu=new WeakMap,cr=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==tl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(xo&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=iu.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&iu.set(e,t))}return t}toString(){return this.cssText}},su=s=>new cr(typeof s=="string"?s:s+"",void 0,tl),Re=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,i,r)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new cr(e,s,tl)},ru=(s,t)=>{if(xo)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),i=_o.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,s.appendChild(n)}},el=xo?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return su(e)})(s):s;var{is:up,defineProperty:dp,getOwnPropertyDescriptor:fp,getOwnPropertyNames:pp,getOwnPropertySymbols:mp,getPrototypeOf:gp}=Object,yo=globalThis,ou=yo.trustedTypes,_p=ou?ou.emptyScript:"",xp=yo.reactiveElementPolyfillSupport,hr=(s,t)=>s,nl={toAttribute(s,t){switch(t){case Boolean:s=s?_p:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},lu=(s,t)=>!up(s,t),au={attribute:!0,type:String,converter:nl,reflect:!1,useDefault:!1,hasChanged:lu};Symbol.metadata??=Symbol("metadata"),yo.litPropertyMetadata??=new WeakMap;var Vn=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=au){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&dp(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){let{get:i,set:r}=fp(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);r?.call(this,o),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??au}static _$Ei(){if(this.hasOwnProperty(hr("elementProperties")))return;let t=gp(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(hr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(hr("properties"))){let e=this.properties,n=[...pp(e),...mp(e)];for(let i of n)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(el(i))}else t!==void 0&&e.push(el(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ru(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:nl).toAttribute(e,n.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:nl;this._$Em=i;let a=o.fromAttribute(e,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,n,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),n??=o.getPropertyOptions(t),!((n.hasChanged??lu)(r,e)||n.useDefault&&n.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:r},o){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:o}=r,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Vn.elementStyles=[],Vn.shadowRootOptions={mode:"open"},Vn[hr("elementProperties")]=new Map,Vn[hr("finalized")]=new Map,xp?.({ReactiveElement:Vn}),(yo.reactiveElementVersions??=[]).push("2.1.2");var cl=globalThis,cu=s=>s,vo=cl.trustedTypes,hu=vo?vo.createPolicy("lit-html",{createHTML:s=>s}):void 0,gu="$lit$",li=`lit$${Math.random().toFixed(9).slice(2)}$`,_u="?"+li,yp=`<${_u}>`,Ci=document,dr=()=>Ci.createComment(""),fr=s=>s===null||typeof s!="object"&&typeof s!="function",hl=Array.isArray,vp=s=>hl(s)||typeof s?.[Symbol.iterator]=="function",il=`[ 	
\f\r]`,ur=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,uu=/-->/g,du=/>/g,Ai=RegExp(`>|${il}(?:([^\\s"'>=/]+)(${il}*=${il}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fu=/'/g,pu=/"/g,xu=/^(?:script|style|textarea|title)$/i,ul=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),V=ul(1),rt=ul(2),ob=ul(3),Pi=Symbol.for("lit-noChange"),X=Symbol.for("lit-nothing"),mu=new WeakMap,Ri=Ci.createTreeWalker(Ci,129);function yu(s,t){if(!hl(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return hu!==void 0?hu.createHTML(t):t}var bp=(s,t)=>{let e=s.length-1,n=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=ur;for(let a=0;a<e;a++){let l=s[a],h,c,u=-1,d=0;for(;d<l.length&&(o.lastIndex=d,c=o.exec(l),c!==null);)d=o.lastIndex,o===ur?c[1]==="!--"?o=uu:c[1]!==void 0?o=du:c[2]!==void 0?(xu.test(c[2])&&(i=RegExp("</"+c[2],"g")),o=Ai):c[3]!==void 0&&(o=Ai):o===Ai?c[0]===">"?(o=i??ur,u=-1):c[1]===void 0?u=-2:(u=o.lastIndex-c[2].length,h=c[1],o=c[3]===void 0?Ai:c[3]==='"'?pu:fu):o===pu||o===fu?o=Ai:o===uu||o===du?o=ur:(o=Ai,i=void 0);let f=o===Ai&&s[a+1].startsWith("/>")?" ":"";r+=o===ur?l+yp:u>=0?(n.push(h),l.slice(0,u)+gu+l.slice(u)+li+f):l+li+(u===-2?a:f)}return[yu(s,r+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},pr=class s{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let r=0,o=0,a=t.length-1,l=this.parts,[h,c]=bp(t,e);if(this.el=s.createElement(h,n),Ri.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=Ri.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(gu)){let d=c[o++],f=i.getAttribute(u).split(li),p=/([.?@])?(.*)/.exec(d);l.push({type:1,index:r,name:p[2],strings:f,ctor:p[1]==="."?rl:p[1]==="?"?ol:p[1]==="@"?al:ls}),i.removeAttribute(u)}else u.startsWith(li)&&(l.push({type:6,index:r}),i.removeAttribute(u));if(xu.test(i.tagName)){let u=i.textContent.split(li),d=u.length-1;if(d>0){i.textContent=vo?vo.emptyScript:"";for(let f=0;f<d;f++)i.append(u[f],dr()),Ri.nextNode(),l.push({type:2,index:++r});i.append(u[d],dr())}}}else if(i.nodeType===8)if(i.data===_u)l.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(li,u+1))!==-1;)l.push({type:7,index:r}),u+=li.length-1}r++}}static createElement(t,e){let n=Ci.createElement("template");return n.innerHTML=t,n}};function as(s,t,e=s,n){if(t===Pi)return t;let i=n!==void 0?e._$Co?.[n]:e._$Cl,r=fr(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(t=as(s,i._$AS(s,t.values),i,n)),t}var sl=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??Ci).importNode(e,!0);Ri.currentNode=i;let r=Ri.nextNode(),o=0,a=0,l=n[0];for(;l!==void 0;){if(o===l.index){let h;l.type===2?h=new mr(r,r.nextSibling,this,t):l.type===1?h=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(h=new ll(r,this,t)),this._$AV.push(h),l=n[++a]}o!==l?.index&&(r=Ri.nextNode(),o++)}return Ri.currentNode=Ci,i}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},mr=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=X,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=as(this,t,e),fr(t)?t===X||t==null||t===""?(this._$AH!==X&&this._$AR(),this._$AH=X):t!==this._$AH&&t!==Pi&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):vp(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==X&&fr(this._$AH)?this._$AA.nextSibling.data=t:this.T(Ci.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=pr.createElement(yu(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new sl(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=mu.get(t.strings);return e===void 0&&mu.set(t.strings,e=new pr(t)),e}k(t){hl(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let r of t)i===e.length?e.push(n=new s(this.O(dr()),this.O(dr()),this,this.options)):n=e[i],n._$AI(r),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=cu(t).nextSibling;cu(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ls=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,r){this.type=1,this._$AH=X,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=X}_$AI(t,e=this,n,i){let r=this.strings,o=!1;if(r===void 0)t=as(this,t,e,0),o=!fr(t)||t!==this._$AH&&t!==Pi,o&&(this._$AH=t);else{let a=t,l,h;for(t=r[0],l=0;l<r.length-1;l++)h=as(this,a[n+l],e,l),h===Pi&&(h=this._$AH[l]),o||=!fr(h)||h!==this._$AH[l],h===X?t=X:t!==X&&(t+=(h??"")+r[l+1]),this._$AH[l]=h}o&&!i&&this.j(t)}j(t){t===X?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},rl=class extends ls{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===X?void 0:t}},ol=class extends ls{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==X)}},al=class extends ls{constructor(t,e,n,i,r){super(t,e,n,i,r),this.type=5}_$AI(t,e=this){if((t=as(this,t,e,0)??X)===Pi)return;let n=this._$AH,i=t===X&&n!==X||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==X&&(n===X||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ll=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){as(this,t)}};var Mp=cl.litHtmlPolyfillSupport;Mp?.(pr,mr),(cl.litHtmlVersions??=[]).push("3.3.3");var vu=(s,t,e)=>{let n=e?.renderBefore??t,i=n._$litPart$;if(i===void 0){let r=e?.renderBefore??null;n._$litPart$=i=new mr(t.insertBefore(dr(),r),r,void 0,e??{})}return i._$AI(s),i};var dl=globalThis,Se=class extends Vn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=vu(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Pi}};Se._$litElement$=!0,Se.finalized=!0,dl.litElementHydrateSupport?.({LitElement:Se});var wp=dl.litElementPolyfillSupport;wp?.({LitElement:Se});(dl.litElementVersions??=[]).push("4.2.2");var bu="data:font/woff2;base64,d09GMgABAAAAAFKwABAAAAAA4cgAAFJMAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoEOG4ZQHIGacgZgP1NUQVReAIUiEQgKgdw4gawuC4YWAAE2AiQDjBoEIAWFAAejDAwHG4zFB5heZc7dDrCLfb19NuGOdzuo1uD1/EiEsHEgkGFPs///MxLUGMOH6kDMaqXbjjCRLRuFep5D7WpxVtZdUGnCv+8QXY9bv/czZepwp6YwFSEQi8AgBBYQFjCgSwT2L1Qz/6Z1nKunSURG4ETaadab3i9iOC3Ta97SKncd9tqSGh7CYxzldX6G/R47LSZypynE1PN+q9m3uZRLuJ8fe9Y3PDZ39c+MPcpdDOTmhwo15/Xh+W3+ufehAnYMUVFR0Rk9RUXMTWYPKxCr17o2lq3L9LssF+1c/d/rX6tQ4B/qYu/vEd4EnEQBB5aGjR8Ah1FAwWnV+v5UW36IAEkUuwc7V3pZswz3bgb/13/HJ+N6s5okq1nNs/bkyXyysnZWVnbeabLSpLPmkyTN6tyfJEnSaZJk3ZPMT66nyZpPs9Lk/ty/NGmS+5MkadIkSZKV+5MkN//9AYbsNK3fCLTJY+3xXvdOLuC8tcG/f72jzAxj4E+dpvJ8ce977u74R8sEG0soQBVbBwu3YsF49DX/e51v90qGmXuejOHps8T9btEFHsh+Hyz5U4gdubFbuTX/IFe7XC1PHxpYl32LaS59NZ/Elw4icBvt8j5rEgSh7HIvgiCYft71k5uP7w6xJIhYkAgQCJpflXXvMneeu6wdnJfzwMOK9/C8m/4fU1MliUmqlkYRHAgiqMhad8Jly+ECilcBBxpRcWYsO7I6TJptxjKj6cvYZuyO/5L9G9OpXWaOt5Y5XNt93Yg3w601lUgotCBuDR+2bV+2PZ0XoxMr/n+dfrVPtud/fbZnZoG4aCZ/AaCotub7np4s6cmKZTsgQxJbyd/IHxXngzwYW/YfKzCEKMdDzNUCYDtnTr9NuXVBUJT1ni26Pet/LWu23/ydup7Ly0FWWygkwjV5kK53ti/09v4LOThCmot9gVgeoTAmRBeyUBQKbRDGYQT+ky3LtOp3lff11JZJZxwDRkTxwZg55SD7NV09oO6W/qpqtXOsAyNFuL1jEIxhpGOPCXVJYgovDez7mqpT2pXUqY3DSS/roHcAhVgkTaW0MraGD7iczhmWZPO0Jn7uS80blN1e6xzIoc4K4xEZI4wIptjtrf/u0QPSZRgjgbfxFcJsGcwRwhdvTbSKqoY1gOdSXfx/YXzZNI0QQghhhPGn9H5p3wPRKV1IulEsk9vve9ppTWvQmG0l6WoUOwIGVASioFu+V/6sggDQAQAAFKYI2CDgwgWBkBCBu0gEEtEIYiUiGGccAplMBHJyBNmKESiVI6hUh6BBA4ImrQg++IDgq68IKSElYIiClIEhFaQaDGklk8CQaaQdAwKAC0feqESamAq9yoLGauiBBQDfosirew2wARDG8tCcfyTo+xKC0gV0oBwDdYteA6gFNVptAD6iDtWkvFo+1xgd+c49Jx/zX/16BtQvkYzk7ibyqozUa9LfgfxZMIK0Kn3B8jOQodxZ7RpYF/NfXgEghbnjmyKnczSHsgfINv8mAaybvMTAGoSUAUPGX1JBB+aOJM5+rydB+zgJAVCAcwV50ehaMdCBXqkr607AeYGPHpRsMDrhy56gMEDABpqc2ORMLhROESSlGJLReJJTNhVSESnWltEDkDvIRHJZ7pkEiQApxAgukyb7A4ToRXXxb7CH3FPAXlAQEBCY0CMlnYTLqCRVD1ZkIplkTCdtj8jn5nfUKtIzc0ejIlJ5sLt8JvBg0FcB1s7BQCMJsjgmRKWFIyetWVRQ2QjxtaiqFoFvRv5PLN4C3jdUVAl3VRBaLUewgqs2KCluE0Dnj3/zQgMc6MGQMVPmLFmzw+fImZA7EW9+goQIEylarARjyaRIk0EuV75CpZQqVKnVoEmrKaZpM8Msc3XqttBiy6y0xjobbbbNDrvssd8h/Y467pRzLrrsqhtuueO+IU/84jd/+MsLr/zjP+989MV3I2LRahpKHX1UBovDF0lkCleNm6fey2S22n18A8IoTlLpTDaXLxRL5Uq1Q2ZCudPouOf4wXHZEXQ49MLL9pP2PcJ6fQDbHdt3tnm2Ottk699jwqz51C3qJNVIuSx3LN9ZLlrKLTacF833zFfNlFnJ+SL/jzxC7iTZxH8jG4k6/M8Rz/Af4lyIz8CbsH+K3wgf/5XYLCwdexP9Gj4PnQMmzFV/Wf+8fOCPKEwwpv84OgJ7ay/vxn0VuSFntxP5yTZx8K/r1SoNFn3JL5nlMfj4yxdO4KE5OOP/2v5lTn5ofMNcpsFk6k6+yTxOxuZYGeFR/uH6bnsFh9HQ/cwP6GBu0G3SD/ub3t9bu2qX6RTdktfZZ/IIPPleFlH/PuIP7DHrCdF+D9xtd47IRKS5GLp5Xk/jRvegv/7b3mk3mi9N089sVI0MVKgLdaqugLqWuf5TXVe+yl7RXFm8wTV63bu6rzSXH/0HZaz0lgzB18JX2G3mzfx94GdWV3ORo9LIipk+U1EoX6eX10+XriWdpJpsJ5r2KQH2+4drXxnrweey6rAnUT/yR86Ix9P7OR0mQjiEQrHdveBVoAgkB87lsH3lF3zUN9+/eBOv+73god69I+CO3LaNLRdaBefSSfKmMit3vyE7bSfCEkuXZ1mvrHO7wMLOfJ951JfJFJpbmG0ygobXYJh+1d26RQdM3kdA29FM/IejjtUb1ayqlbqSVWBFZHhAjhpeWWLIMzgghQyvBElC/fotXFTcFinU/nGdwsvM7wb7bHduq+lxJnJRhk2DP6XWiiUR+JTqzMxxvODWzbgaVm6LI5G7EYm2cCFTp9J9Uw+bAkml9qqV0ipqVOvVQsEUQPzPkyCe+dpf+3gv6kU9hQlkhIwN/f20vlJwR2GGCwIWujBYbToKPWiiI+mZqnNnKbuVgPbzLvm2hybStOeH0YLmFykccfluAhMEonfPB6kCaex2O6udxgpFZbP8zWH5YbdqQoO7su0/ofiP3nh9jMzIzMzK7MzJ3Mxztzba8dbz8NQpB+b8ANro20HKQEFnHw2aN/VgP3oD42X6zMn3R5LJGP7/uZbUkXrSQBpJE2mO8r9YqJdJSA+MbyeK8/xSUJA7g2HfGumShjWrFbDkq7WkGVp5fHcoChPuxyiSSfVuAn+NTw8j0IwXvE0jX53pnDu3nqvDbl9lU+AXRvLGe02ASDqJSF22i2JCWualZl3Rp79QCiplJWaSJen6/eiPgM/NOmCqef7QzK3rbV/+mwZyJQrkyGD5nuh+olIR/b5QQRn98etWIPTFdkGjf0/oO+8Bx9/2jZPARL+np51gbcoUfvwjdA9kHar7CzepQrTIie0oD9HVXqxj8hDNlfDvqdF+16nhb3wu45cCzxd4KdR553uyyTFFve+uLgdqg/iuSo12gU73nedjfx1lsUp3gVzKgmSFD/hqs5S3BLxwjZZvZwUMlc88m1by5VNJ+OJfinr1tyZ/bSYco126cU5mAqIuDiWhhD1Odd+Wu6TG1W7R6RKbLO1vIyzF8slKp7PSFWy9p2PDVICMFe3n1D5toM7SvjD75OT1VHBAUgSU2ANvEwDx87MAD+Rk4gYTMMAjE7Dezf58k70gFjisjXwgbnms2vpUuWDZqdHKdRaWmJl9evJGH80vFhVeXWinGW+Jq2aVicj4f+L/Xcbi9ftcDTUQtlP8SR7gn73LdCiav3E0ZcgkIh9lnT4kMdedCm8bFNEdR8Wf6h9/YPZPVZfDkRpdUSfcGWxeOR/Hb6kBx8Hw4Puwmt/9tBF0pe9vL+G/7dBdLYT9/Rs3gNl7fV71o4F0Ht1r/YsCF49GeIi94HpU/Rore7m/B/Mr9oT0W4nIe0Sn9wrYX0d4iD3q9m36Gd9kflebn7E7ZZe59unu2UlLZiUjPsS+MNz6XZR+xNdjbDXXYfSjfB05rM5O8yO2/sGW6rYVkbYbnUO3k04NJ5cRRth2XMeg7/HF9x3RfI9NK88vrp1apZ3+bJhVjTDCtuw2Gn2LT8ZvgPkWG13WnmuflmhnrTdmx444wpobrrHnMn3ho8Tqd0+QvuQjdljdDM0XVuxgNT7GikirQ+fRFX50UDiN8B1L1z0e04Hjyj+i5sCSl4ffEXl5Zac/UNh/jvAdS8ktLtpwbPnFbDYsSVl0rn26qJ2kMhs/4ncshuFCXSrRgr2JeeTuGVpkLzqsLkGzYAEP5tI9pDpGQ9M/p/Pl3WPdv7N+nxNEAOTeVHpj1/tpbN4AtkydRGSYUZqu8cg4RKwp5X1MhMfdAjvtdj6N2Lp+Z5oRTFt2UiIyU9XaNkCJdFq/7HgwcXcfFIPy+XvTDsoj91JqtDat3bMowTyKQUHuNlN0CvTtxHaKLW3XNdoZO72tVchub/ADbRXQFVZ6J6AH1hTorGsDdJc11mF1Tpo76AiPPMSRifZR0TOepiMdJzc4Rec+3CKOVlGLdcHTEtPiZh/SvPmP41QjM2Yi821DazQZifK0TZPl+N81wSrfOMEEjJZL09L3WTmVR1O1vHqaqUuFresFfol26O4iiqm+YfwCDBXWZ38jgLq+7UUFrqagBaVsXtbN1kqfjmCMt3TYuhtgp+xJac24ukulzBOH1VVpSryBg3a1vlJEmno6j7Yi4aEg1mHECabkcBAL6ynH7CkHTqEv8pnFAas0OSbrQT+qxdTQBmX4WH27Bpk2CW8XAC/rsI9PbErxHqAPummaUnk3YPw4NGn5Ei9MY5OI9ALFvG/tWCrCRjzF0BzW1fGgiNUd1Fdu3CnimcYBe8/EGOIH9dG4QUQaQvoHWmMjhGd4H4Gu4OWOLizDdipQgKmVhzUFKJSp5LA6CU2ATrc3cBmROqUWdKCrx8H11dvBCVRl6etUKFxlzP1HBQpvpjbj+1fGRRXe688QkSqvFrQ/UIk0SUzHtdYi0kn5P6FRcqzTWWBHY2NECdhYQLMLoP1yjEtURizrhxIvjXompjPMzutYT+7JTQEtdeCHz+kIGN37IbKUUjIxrgHpXMkjU0ZJh9XRaUx0gQMk+gWqa6JRhX444nD/ExyaQ/9J/iwYlVeaDA0GSMcr66FoNECG+ewfA6Q6ybT7DM/hHkQRsQ8BLJvEaMJ9QsDIxzPpQEMKXiIPK0bBE3sOCA7Da0/ntTg979kUb4bwgwC+D/KpCfKzYcl12kIShhcoaS7fI1GGkzA+R42I/I4UncuKTPmGFrSouleA0i/OhOfHqgRytitO6IxB5Is9c0Y2flKx86hT3Z2b7wS6tqUv9FztR60XaxG0Qv9teRGQRVipYIEE9BfIvK4gEy99uAP2m+GR6dmS11V7NyoqupYXHqV9OZpEM7eY7j8XrOYromvzBTNjOKwuRcMgrfFIG3NkSt9T0aNtMzpbtkIAkYaGrTYNEYUujnbVpW4ipQuG8anZkkor7dxl1dQKpZB2Wj04Kz2CJ5qqpHRXKJDililQAAWe0WB80jUIzdFeUkVEajAtaJJTn4VkJY9ZCI2G3SStvwc158+WRs4gQQdQyTOQsNo7vAgVGiaP8FNd+zckKnzmrGxwG6D+xqwngsZsOifs7vgeeX1UmVRhXKT1InU6KR5+w/aPg8onWZ+n83iUlRhe4B9fHN6+ugck/vhl43VWc1h3vgAs4wO/IACrRoz4JIZLLUsLpoZ1NG4cp6tHSEHTkpp1xxjgGx73UJMHTWmAr/LYcFi3ZQBLNDQJqeqXT10yHVZhqQrqubtYOopYGSXZogJ9xr1dJlChpk9yLydgpfaT4knCMqumZiiGJBT14Mr2CKNRMaV2UqH4oJB5Pakiong/g5vx1755j2tNatllRabrey1oveCreW5sIgpEzJUpixyNGeAtPP65KDK6iP8hwrNEENn3eItrY6vD5RW6b/rhVDZw8RrgX3i0wcUubiLgJBEXnURkJ1+tOw+f1xsUQreIIIksror0NzxsMglkgN6IB9uMJ47mNYgBe8zIBBU1PV6V5a7FFX4F7tkMnB84SwZ4CfdlcPaOmwhgw3OceXbZwAJxNkhExjStOSPv30ep6clGmXTuEFo4F8+V2eOw+wxxEuhjiutxwXt0H3D/yg2u33h2kAYH+BPNBVJ33EQgGkhqSUSOWjorNbROMTTCIaKky/v0Oxq5z2/M74gwyT+69mmdtpanAYZxCcpnedUQKZwTpF9RX3vHbX5FBA4dS46MU02fGVI7tkStOeqqfVjYhc8fM7yByBy+R4B+Rq3z4SvzFOE5wxW5H4bYc/qz/B0wOqfgIyyuivQY1SD7MAP0SKqGw+pkNA/h83nGFpl8JhVlRaJUHvgkgCDW2h88ce71OmBY7vdUryB7ZQvQA1SI97JmEN5jhqsif+zErHf4n1WuAHdazCWf9wCAe8crvC+Z5i5KEpN/AXCpcFEMWnwKRYsJJ3K3wl4T6y8rcRoLxZlLF+g2rqhPZ81tFC5JyZk6Ksuzk6Ejag1aS9r256h8NLspoXMdxU1F8S5ibyrqc1yNXUI+ERdKRM57Ot0VdesuewT+OBd75Cn2XiLFANdRYshjg4Q3wDUp7R3WbXRgiYbcwcN1OQEiNAgVI3FPvRilsqDnfgx/LdgSWDUXA5qkWM7ZpitSfFFY3RrNFWTfeNjZkTBlDSpGHJ56LBFxBXBAIks6y0qXUHi9ZTCXkGFiran2aJ1at2SmY/M/nh+nq5GtspNFAV1AwUImdOaAzktB7rC6Bs15ZBQe+X3BkUiUSIesbKaR0hYUPd1MNIH92f5gHmFH+RyKNM5wJdNEOoscRXrASuYG6IzkiMNbeE+m3PTpWwi52sK+kw8s4yMXamANF0x6HbKRUjGsNXPEBKkIXuFqk0AL86QwADqJrAbN40InnZAs32F1CM0JaDoeCWFHJk1JRc8M5bdijusfR6ClqaFRbrMzRt/QMWRrsBPGoGOSSRLWhOYY1MKLbbcBmCU1rfOobdF7Zy5dq2IsHx9QXc4W0RGkOW9zzBGouqE9Y7pgnGrVPmDp3Uq1bvUH1gYggvOGSmVxVaSfkMJZGTFAfZLKzHilZQ5DKbHHjEzKJRVlXWuOuuH3N0RMB988ef8GH3gC7P49ThHiR7IBiKBiZ4WqAO1DovHy2OyF3GH2vTogXzNckfvye/Zq7eStE29lCTniAi3tRlz3gcLshmyXQJz6+BbRWsCFY09u+qYSO/VOsVOhXt2wOxVNVMg1WrytqSI4cK1wo3CQis7NNdsfiuHdlNkO6ULck0Rk6UjZPUhL19343127U7xcV1C1LVzFUIJdBW1FFIIkc66ItkjkTlgdm2YL3GmRGJcdmZyRFlQiusd7nDqInB9DC7w1KiQTysUdJJwcT+tkT5sQ0bPzFPcAgF73JwI83omaHjgYw/VZOQfYaMe2AzFO6QkUwsOqAzYaKsrqcwMJPKqTHdACtAGhzTs0sx4OwOwbniIc2H2gcEW/fbvOXnUcfRDL8q/ZgDVJObl4wceYfZsdByI1QWsRDD8rlQCb+OkveIBKl5n6KptIj29E6dWUMUuxtJT2tMbsZRvSZcn1pVqsRUcsMR1CVxA2EGz8UM7ZeFqNQA35qbN6tEoCacLqrmlWwcqJjF12ZLJSWlDZ4X4r0+g+cM8dMiSWKxVoOfxCaZkKE60Q/w0Bu2WWQybvWRDq4jQDLagl1NXu7IfW4GvyawsQPjCy9EYBWgp/1UtxswRSiAkneu16ueSkK+6+H/upIKmc6aNF8KretJtFkHhiGjs6laamYb6Lzi1Z6yZ09XmEFPwZYwj/92Cl/83O8Dzi2G4FWgBPCcfgPAvNF0+csDodzXx4CnGWL3vagGMtqMP1taeRo4pfjBlBvWQts9U6J6irdNOq5M4h6hI3Hsaf3aarNMeLxLmaulxNR+z3CJ+zS8ReUT3fwkyJ3kkFmgd3OesVBahDXNBhdVmaeTAdoif12dMbQI1sH2FaxbEWVMfUC1QCpjdjSd5DJx4mm51M00Fz4JzBnHb6SjN7O9/7fMgSsCSjJUX3dVYYGGVGdEpdu2l31y5aKwEXXBghp32kmXBYXntjZsKwiha/U7ft7YmXTwLEaWFd0XzrfOXbIzvM/mpFG5+kHrUQbM5MUDtsnzfDph2CWkxvoj90JAvyjqtSbdICi2irZtsN7dAzZrUUAA0cL45r/6IDy4YM+LxjQzQdVs2zHjMd/Jmw1kRkPqjT2W3siGv1dqUGv+VUFk2FZfIqxUwFLxoqQy07TjX4tDYPavqsmjpKS9SvKnk8ChzXJbSfwVVYXBVpMsx25rIM0CQxy2Y8lzQTwUXYY0YmzkdFWX3njc0Q1ByZgy3QtLhrpJNju3lTqprtJUVCbiRuDh2+fUEF8OxT9lKwE+bKl4XqMVwV78SxN+yNHa3lWvloTPA8x55TI4w3YINXbbLSKf4V1h3ryLdmgRZ1XDPGGGfelN/FAjZX4k+zUqpDnToijOkguVL/iATnYqeuAtXDmAFnckyH6kQfd1hdhaYOHMQjTNZ1mEZIRS9PPX5o44INUH51Kvr45zjGQ+dZWxxb6fSKC7YyZDSMZqe69zXDU5FqRIc7rG6BphpsZI9hMiKxPi0oQ9IyFkfej1PGYFVOJVEltBuvfDOVYHmiNKhbUIFgmZNrZmbJWleyLUWkrGjHUEcuA1LDKXtFub5jd0x5KWWuM9GCLCV1uqK7GXq/HkgKyTlUeEYupIA6yQodASoTtdOMVwCjgCQTuctnqcdgoxe2r1HHaWa1oHJey65LFHMfEXAzBLG2J2OsQEVQ9ZBtPKyKVCKqgvDW6DU2Kt5ThRbcKWiKIHqyLGREEi26hZHnuOxe5nD4by0bARCX7qE5xBioAMpT0FRH+qlAlKgZTzpMAS5fDqiWG4lIl7rOo1TZ4SA2ecQJLrHhqeK0Ik+BOGUdMSnyZjNmPNGxecp4cIqUIWpoWMEffvKVi7w3WQYynRWHh6si5UA+zxcqA5Qt8oEZfx6ZLJxb7DEj07lMRVk9Ds9vSHssLXAokylWIAGTA9qY3Q0AJqCUuV3gW7vMTy9QoP6s8BSk2jQ3PXFaGMfa1immJSlvVIiRdqW4Zlvv/GOaeJuAM9EBROmQMA9Ck752qt8d5VPRpjgu4GY1I/zA6cBhYpGqmB59sanK/GxUV73V8yxUbD2bsBVu8/LOxWnuJUQjQSPQaDzEGMQ1weNMdxZ4EeNuCG6pokpmDURb6Il7N34m/NYcLHEa/8bqKjVP9QXmMrRz9Qes1qz0918AgIAKtqgCjYMIZKxTgJLk0jXjscKMgyDfwyLU/s2SFhRz1HMvoWSl57Eh3LzZQX1zqE2JuDg9qnSJn/7BIhRdEQmpvnxaKqv149nZneIHYzAoiAWjZml+sEM/MXf/uGVHdq7WqjWE9NYf47XQ0WB2Y6XTgQOez064OVA8zknwDIcoFCfnSDMeBiYOXC94/qcqJq5GTY/cwR+HF71oRhs58j44/0uAt7baSIozFWAZwj3lJJXTMAxA40BDMXunBhgPMiMFJ7oblrigjt2w9QUGZpkoFt/B6fH700dxcSV/OUFCQxJiKyTBSQtS4NgsRclp1YxnkyYKJJlHyBFFJmJARdfChz+DqBHgDCLH4qpIERBqmXjKAIlFyJvxRNSEg8DYY9ZsHFSU1edD9TCSbKAG/zksExIFaAwE2BM8EwqCwXx2Kg5STZqROto+HtiyKbC79JtUbnIpcMYBRMHgKx6EJngNR8Z1xphNceHwUeDoKh6lBp1lcVWkQPCmTCcZoADht8x4OmL8QXvZY0Ym2kZFWT3+Pq2FhcmvVYF7tpleVoB8wTU9zTU+oOlMONFrh8je+vtUhffJBnnEWYN6yuaqSKPBWTMVZYC8hNM7rA6j8QRl5xlbZKKMVJTVr3JxtuLjmQHUgqMA8gDb82TPeIAiC1m7E4AcCvkxERpAtj2Znl9MU30X0y7PY4/abwgtD25/2Opwn2lHtVzjQOodiRVuWmUdxq0kJbtI03X+HQ3O1bdDqukzeepIWqCJrYCZ+KY1kl3J38dO6DpbNef9eMCrkkhtwRgml5KJaVkhI1dh/AlYvnEpCcc2A3WQBhF7RvSSy83bxd8gBOyEK4AEYFhzgoTegJyEITfj0blxAv7GFh0o+gO5gBusLNcm4SIUPUvmYVK8XOm3G2XgoENCcgDt9ohtHIAtz0JUHBUwATZchEnGaq5BD5vgZeC3VWbMmU4qkD1oaoNVgXhCjZrxaGRGAbXYY0YmVKairKtYlfTw2+T2C8bHeJhWfOYlChUhsi0pj/UYGyArz7SFzQRIx4QTI+yqeM3i77BuIs9kPNxA8B0BkhUovCdoh63OjvcGEOCm+sWp9/1fxurK4QxZgAx5fGEtVExwJDW6PZ2E+RRntxiqN/h/2NhkiSlKyWZKkEGHdWQGFt+j05iBHLiC1uLa1WrNFRTu2E961oVEu1JXX/C3349knoOJxGqKE0g29vTywoFwHWkjEzCZnlQbkzW8aIiMIS2DtR6hB8TEQUJGoP94eBsj4G2g5SHjd0zzP9wzqb7X85q9M01vU0a8/iy15CREJczm3WnmoNE/tOkN08nnVVtLBs+gEiq5ICf9PSp6eTWMvsH1RBoGF6xoUyLGPx7e2NEbzRI/YYNU8oyfKpIuyA6QdBarIulUQ/VWQsQ2JmnvkSkr44nQcEFM2JGRiYCKGbN/PdjgmbjhB9wKbm6B2CA6GccRIK34V/ddxjYYTWAJu3pqYE0bNT2u7TeQ3PDdGxJLrDfHrDecOW5VU1vT67aHU801U5SQFfFEShjZwIgqITVZ6xB5BSk5szWaqdsHfw5YNJMsogHQzh1GLOHDw4jkwjsxQAEOAABtoACUA9gAEH8GcJauaiF858HADMedB7LxdwOogD4B8GiAlBX98m7liLYoyhoJgEU+TCP6WQGz1pgElOTGQYUwTQnrQwb05CjZhMIg50VGYyKrxERYdMGLxMQ0Hky68BRkGgBqFPdn3L9w2i7btdUKjkAk3CL8iW3Cs+LZ8fg8Ac+HF8yTRBcxx35xfJjQ+Kaq/wl0gc1LsJ7gqfCLAAJBIL/EmGfBs/lo3ryg37v44hkgAQA1mTxAdfze17x6xb8MVNuvJQDw+125335vIRHfv7811/TXvz4jHxAAYQC5PwEg69yrJGw/kkVZBv9j+7/FDlnlUzQJF4ett8FK3823WbfVFlgYQEWNpeGAgAtt6EIfJkyZMWfDlp1RePiE3HkQ8eTFj78AgYL1WmNTWNieOoSIIiEVa6xxkshkmEAuS7ZcpcoolatUpV6DRk1abYwxekLx1hIffPHR15gQHVJLdDHRvjDYEj3STAwIwRxzU080iDaWpwWzTbJfpw5dltEEBQtsaEALHOjAmAFDRqxZsGRFD/YEHDhy4WSYM1+jefMRxE2FcKHGiBBGLFK0RHHiJUiXLEWqGDkK5clXrMCIInWq1ajVTKGFq5JKSBX22GuHXXbbiYCo1fQBgHQCwJgAlAvYfQDXI6BhBzDrAAADqr7pQL8g3sJGmEgewJZeBZ90ob1plC+mHUMCSBagpWk6VltLeWyPbWMTeaui5CGkFTsuFSLJSYQjsmBHTFA86OjtDiddvLzt+z0+N4RdunJDdnfPbc8+vzJsJlqnwr2Uu5hEIdO4BA/lG1h67MNMT3pz/wzkyJUi7MPnWXgF9JAtVK1PEVeXK4udkBSCIGs0Uojb/jmhwO+Y6cEmdNsl2YjK2q1qix3YsdtjzmKmnBVZt1Ss2l6DPaUs+31wk79n2+lczZ3uyOjqtXZOJRy1z35mdnwvIw0He3t+XmVZB7rLLCv6sV9t8W7LdlWkuR8KJoUyuEDAKeoUY7lG57cE4BtW1dEREaaYAPwChcDe09YRyuRBLl1C9E1SUb4uS0z6m8RydVKOVUAQ3SgXHqBnb6pvxds3SPG+nhnXPktbRGuad+Me0dUhHoE2JyASZyOjuehOuW2v9ch7vMecS0b2lraZixNocs9vwC0oI6iij5CfsrzlxVuXRHWZsCIWSRndy/VT55hOhpE1dmvUhCCOlLHpm7yKHBR4zDBbuCR6QQisAhY+QHOHLDiYMSYW078fEpP9MTdv/Z6LB/fWg5gtOZENXPkx9W44vxD8iwdfceOUwjpWxYr2sPdWs/HMw3pEQiAJQIpj9VBqW2G0oG0elPL/y1Hn2mj5jQxXrjAoT/J1iITD7WEbWIW7Lcln0MGSpqCeT2OkO29chy8fXk8BwlSPI+AEG6e1sdDbd88RxVAexYQiRsEIv2aiFrIwCItfgBAFCSUAB2XCEUkBtA+AZkMhHxWElc0jbkkbwPEo4K7MLFy1y1vcboLF/nBULO2by5MhObm6rB2nE2sLqKSFkq+lrylN+2dMHz2X3pCWtiidKXB3BcmYG8dGbo92XKO1PCSrXgnC1sKKRndAU+kQJnZvDhDcmxBrPKk6NZUJnlAAND63INT9rYsRBFoa04E6/AwdUQ6TdbaIAhCOgE3X0Lq7WO5uDh4rqxarC7IGM7phWF+H2HlZkbUlVedjoipX4NswC1PN2AbXLYZdWmfLkBohJVuL3LrBw+QB+JTiiHYiMjlRujZEGe8pG6FvOKiw7B/wWWZn9mgb8ogesp5VgAxLr3sVdu1fbgtCg3JktagClt326WVuvNNDxjmxrqR2BSrSxFYfCUkRpPHhEJcGPJQt2ApiIXEreE8FVzaDA4ZP7ZkJvhjXYwhhd+57QVg+cWg/ulgjhqkXtpqdxQ+OtPnzLcQOiN0CVcjrfwAoTNO6Ue1Z6IZFCIXBMplcKgFVkjTMIpOdfPAg0ZQQgHDkbb8SsWwnDnVREbkkGKkZBSBEkjyqXC/gTCsUEUehZklB1Zg4MJxWhjc+HKPVIavRALilEltwrLhSoauqefsn6BR2XLqa5rqLzGfKDbgD/yjiy5RYo6FKGMCCEG2DIYdBZ0T1i9fO2ckn/A8Iq2QQOBHSHRCYAF7pnh0WT225i7VqaHPalr0sM2KHqMKmijthR3/UWBf2Io/BihrSYxr0lDx417u3hwjuMgKdgJuu8y28woIFb+BsS8cWK9JecnzMyFgb8BN0Ji74KfZZENTGrck7FNhGG+FtltPMSJ5Iud1pj56Azl+R2vVfU4FBKrh4Kc4vinw8o0kfkNp4P6676tLrRkZeXUtrOiphUIwxBc0OtAjsXr9ncDf3Pcf6U3VEyERlSh3mqO3U3BMm02XF29ggMNrGSMdNErO9MH/YiI+pfhB8Lw70FXw84r3PXTq46crUPqVIKWsr2XIZ7o8OYn1fp91K82rBml2iVP21bNrve/LHqozfqlfskZtZjLDRKEC+47HNOgLoFMMK1KDta4pAq8I1UK0mDEx57VPYMb3uj7pQ6D5q7DSLKejiYSGPFTyCXolrvT6SbrGMTPMrRaqiEWF1q1aUonxuGZfZmHTeXiMe8bYzWhweWqdegSS5ZmT9pqtgN67oQm3p8qU2g2JdMmCWGvZo0VqUywOpxw0j2ombIKEiUcU+L4ZBXTsaEMS6t0Hh6u6cDOt264fY9yh6CqwzD9MT27/k2hqDBkxT7p3lF48z+sGhz7lnUt6U0XZpKa70VOJropsZ0DNIeHGKT67T9NFLMlxPNGV/Bv0z65n8g2jDa0FcjSEpg9RL+x3c/eq6FtZ2e28bSayHrXn7Jl56tKTqG0/tm0C+s7PvCjI1z8twt1+M6OfpO+WjVdjM3RkTprxSS89KuchKBiTZFEOukhmKiUesYLRtMLxrHbRR69fsOgujFYWpzre2LYNAcKlDkGo15EqGHC7tOlqxuBksMu5PIW7CCldDlOIiNa4z+7hqg5tYXRPcc11MNb+b6NrmMgf9/VHjbCM959D2l0vlq0hx9ZaSfDxGGOIJ8nFAJNfrO5WZrVBGqVOOSJUiP8osLWOeEsVkw6CDBFBDW2uXy3yPzN3HsZhG7pQT6knDKG3ZqFOQe9pcLU5XjUlfieiqooVyiCg9iLIVfXoN3FF37CJRwEhN1y3Lj3WB+zPliHqYN6x0YHgSDngrUkLJxCw5Y1yXjhqyr6FSY8eu5abz96V/F55XH17tShvXpNMmUpHwhPOJYbHOLcMu03g5n8jZ/KNW0hq/NRoSErpLI8fGoUr1Xcgz4dmmhCgULrioK2kjzFwyaoMf0sG1bFwBCUUkckoC485Q1Y6yftSSSzQL16mrO1Id77unp6uUube1tynN3/uiUGB+ynU6K41D++hl3CcWfLkDg/oCdYSd7WSCTLCuVEzzHlfLKFXpNDcpmcZvLZi7uMg+OHDzk0Afc0tPG/oGe9w8PmuPPtxRvWBh4EiTjroLZLi7xc0fZ9HW3izgd2s6BkN0eNh8MRn01v7sH/3pu+diKvH/E87332fDH42aWLSRnxXGRux97faUZEHiiBTJd6yPNj+fLpCht547KScaEhMpY85Wq0V3HCPaGgFYZ1NlJtrteLI7Obljzh437qg2R2xWr+7V3nYoWpXH6RP9XIpfNXUeBDgJXQkYaHMgZ3tkTs1G1iNOCZZq5vR8PK01qcuKwBKPlrSX1vTOZGyKk24ylVvTaS4jtMbMxEu0KaWZBSYgTGP9w6hJfEVocUgLGX9r7iZkn2lcJiQUkpTN0/mmSs35LQIx+7tVM58FezX+mKlYT1jBYnxdhNgryI/2029xpmXE7Hs1jFjwYda0vmQKA9dnxuwWYt/YUedpHxjZtRBxEqXRjtTeY4ebM5yZL+miGM5v52c6KI17oceUp0kPr+cOP1j/MN9ow52/fZQsYdD6dS1DwSMeHUoNGTzTuNcgLSi4lSXTjerlk+mhNQKU4wp9QSBrU8qHX66QL7WSZtLnHMIhEB7So3POoBY75fTavBrQ9vSPmvXt01R/o0PWJKjclFHyIYIVnnCnfabuPvF1uhg6W3d2ZbP2be+6I39nZ/WDUL5PG9S2oB9XvkoqfvMmY6s8c1I+WRlBlSpBVgSZjHE7hdwiSJu9SNlKmqOy4kSpskSrIwD1hCiqn+wFOs/bj3MxzdxbyYw20SzjjBxCWKx5v7BB3P9kwrpNh7JOdjednHu4BN0oAvJu2/r9JlDPWqrQtEipQdCnKItWwoQNzUtdT1dRCiYkZu7sODdNyco8yhkcK7PKrIvcpB7QkU8cAbfqXMaAJPe5wpzpGY3imYCXW9fgJoaqxn7S2RiSoYqZr1bM2RGmLFePp2WYuWzIgp6mwGQbOuXz5DyV3CmfofN8jrKvSaJttxHtqFENlCBW1Ag5mkkmTdEiRllKT3oMYIMxAVmzGFy1T5m6veCYyYy4AjzWxxHLcsWaCzOxRmjSJwpOVJ9JuUoRS91Yvb7NTj2d8VFOd+7Izyc3FJ4zvcrPXORLKNnixoMkk0ldZmC5XbrExbV8FPgC9XSN7tlm5oNM+L81/myNW9hvy7RmAp2i7T9JXyB+Xy8+Ezro8ItImT43p5wVpo03ZbtLrBsfC92zfE61BKSRaAeCs3xGWARhep2GsX3OXocybfokiRZkO531omItRSuEjlnpymhOpyWsMyzIiuCUJ6SezVWgRkuNUBsNqnoA0ChLdysCI31y+ZlX22nx+JlavdPr219eGA6PTpNC+4DERKuvfI3iF8tybKowEsmvn0J30JgqpcsYd5G7xKh9SE6hd/qimhUwxOa30/fzfz/aTMFTb1+qEst9W1/MRQYeeSdEybd2VTCI3XxMdg/fKwwQr7eRcWhj7lE2Hvcbo65XWwM7+GMjeLK2dl75LbObMvzHD9hXPxW1+8wjyPqWl/kRKbtc0s5JnRjvG41PjV6NxG9THmph1h0079WI1acmfl3JowVVfVBq3dn4qtFEGJIa4XQ6+jyO6NTxXZN9E65wY/sEcsEWRd2+pRrPZKKsueXjA5NrOvyTCeHmqtqGEe7HNUjW2zqXmzx7MjnXm+eZGd45nCMrMqCvG30RkJ8bmnh2KEv65S/eJyLlZMCImgtkZfHjaxR2y4e66OP31tObQX/yhGvzC676mb7XpQWh4W+KO+or5YV2VwGctDy1uCRgQBRVkVJyEZyH2gi90eZA55XN0BMmlQo36WcCKSsyX6YM4w5CGaqREURErgjhDIIRBgOBI06EGGFlIQymCKd/fQOD1wKk7F0phkp5XljnWtnty8zDS9XJZ8v7Vw+fszaqtLUkn9TWmSbWOk894bATfFyO+3rAKkuY4vxjWfqvyujwTtp5RzRe9EZCMoj8fIAu/0tost58HRyJyIHV9It9dNhDw4z2SaC8awWfQBCj16jX0It3/iCFpWyZ3siQlA3D+AlEHj9Is5JLW6eD6mFG17pNWzcQPj9n6m5vjAbdw8xHDhq4hmc4nx7klWKji2KezBgOsoo0ajjTuM0B01sjM1opVqNWl0bnaBbkw7N+65iSGEuh44aK4Vm/drzzRiyFThuAGysyVyanPCIPhfEKQHfiEaADhwaEQByIZAx69AgwBBRw7pql8hbXxy3i+xXHK7o4P6DvMuT7zVUu5f+yij9WxqEPPlhFrxs9mMyCGnmrf+EkCf/tU6/4t3Dtj+zhp5J6pTpC4OoaexubVxT1rDBQNhNCWQ0rgHyY6VtP1MhUlcaq6a316wcSVwfjmEZLoLr1YOvh5kNrEs+yowqVqhocI1QRzJPmWiWcFwIjdfW2aV/c/hYitZswhLIZIG9DMFNQBNXDdyLK/xc9hDpcMTxtHdrcq5qu/vAjLUnpDaRF+xHwZMWWSjWVKUyAAyVRyqQpKsHP1vEcbNhiNyjLI6V4TXczCDJqzGjQYxp5sRS/UZ9tY3viDqOmMioDrzsuJz+hL38M3FilFR21qUyqUW8xGQ0WYyqTWtfcDl6cGMqZ+/Jrw0y1enLw6zkvq84Ooco3VK7mvI0UTrR1LROQnJCJIyizp6S4jntby6EDQ50mAdupGq8dHSIkBEA0WHdxalPHj+8LGYfw/a4f6y/WDs6cOu/h+0KnU/B+zyOgNvx5IGe55OQtc/M7R5dKQj9fNkSAsRWb6a2MrdhHg/9wKoqCLnd9RWCPRnExcDQuIphkqsFXEYnX+ucEY5NehGZb1BTmReVlfyiWSUruYScnLNaJGRHaRjkcRf9wsMnlBlCby1ig25mTyFvGcpK4Ao4VvykFbl6OlxtAPS5ckLEwJ5E3qGS7cnoEMVt2Ks/IzT2e0JEgdOVmG4XAyTKPt6HpqTFmmOlPmGKSjtB20lcfj2wL18c73DqcxPownNRpMAvSh2AWIGVFFspUYbyPUIXqZESku2FMhTwf02oNFgJZi1hIgxbT8ZkxFQ0N4KYyQayVU/qKj2clF8fD2yL1cZ/Za0fS0xOm9DDDTCw1HfXaBG4tShFIu5bG2xmIWRKFRttAksq6sBrlDn6r0NN97BMz251wpsZa13RhlRnGSt0dF5RLMUrX1KizeDCXBy/Kw+5KwkYZZ38gYUXkK5RhtA9ThoDhgQd2CKstV+G42aT8a7E82dwICwgBjlkQE27BuWPx8/p+uj+Cex22bfS27Am2ebfp25tBz2H6oLhBRCXUG00MTbKQgdq28LRwbTxAeizGiYbKSr2DCXjz868gGEOIHsOE6KD/Gg3E0vJxN2Xx1TYEu5gmA4KptZgFC4MA/fX8PXTid8do4D/q+wAxE6ZjD5KxpNqWzgYQGWbWNm+9ozg59sSo2Na/VnxCS6lVUGCRPj9Gp6F55TkHaUAIPUTqjyINoUhGIp+JC0oEYqXWjW337cj7o431Pf4W2w7+PRubgbydIFvIkKC8II40JUmReZqYWxmI8DKlvgqPYHTgHgOOYysxyRj0BABYOyg+3lJ1ouVAmiZr0xdaa/MYCbOpj3TSaG53EukzEWZwlBM1ttz+7/ixAVJUuBqwJs8qFJHugKPvt2KhMTvTowtsdtq0osKFkxOxzJXryjYK/y0Izc6pdlb2ydfQTUpOnANVR4XlbGmb2VfXGtmGFlVBmZb0iZI56x9BYsEByeg0uANwggTlu+/L76/ZKhcd2w5neZHXbvbVDEZqW+niGxn8IqgBBCEXtl0YjL2dhVW6GFdFY2sol8nAEbNe18WPqMykwOS8SQnyarxIrNLn8x8NxY2HumWxlCMEw0JPxL6FqRx1FSjuC/jv7bKPD+rCBJurprwOVLMRRXVYjmERsZI2ysXuMomhcH8xqUIRJU7QWqOF0uvNuKmoTKxFLCr967cGx/Vs0GQtc1rIjfTGjczGX5J/IVFjHw3ErLy6jtowE0ZQs0aLmZH5vNR2d4CXRwTVszv7s0qxrOUzOquC0wZzKwRQvUhQN3nyfIFxUbkRAvP/iGgXuaoE9fq5hrXZ2TOdprlA/pVV/7jyyt3NVzTOV8rju2PHx5+zLJ9+tPm6Tfts0oyj4OBh+P01pni6r+Y8ip6HM321E4cgZxSzi+gVjG62hQbTLmqYbnMxL1OVK7dckfn9LrywONEjt6CgR9Ygasi8ZGqWkVVwNHu8h/ZaTyA5q3zsKZM+9t0XA2wVXMgUbCuQsG5eMh7Bykm4jDaXCTPZhqhXZnhhTWysAcffkFkJkNMXTZeWRnfOmfvRdhpUV//2rFsRLjIRFj1ms6JMAh5YE1WQRM1E5QwQfLbDffSUmwY5rMjC0e9+wZjMZhNCWvVKhCQRJzNwUEQvYL46O764qbNGiapD9UqwocexNGdfneiC6NUh+U7gyppQV8Vyyx2jAeEIiVgReZgUrPtSnriqjS4c8z7rmNShQoOgrq3eWtvZAYpY0jK9LkZpeLGR48Lo/zvlEpxbaKzQSBsoShdr1FMezO2nKLcfO7QEp1hzTVqZ85cy/9vOltuyRFVhwKmQK7+mZEBKFpY+9Pd/5OVSQi6oKfbkW8NE5YymqMdEISpJsWVnpMQjtFaiWpm3SoKiDGjTotYgLdLWuaDILFZTKDiDnzcE19Roseqapuot9M1ssm7ihBxiHhcblmELxLPLPTVUJNaEgc+WVWybFVnCFm7g8zcIqTF4khszu104v9DqeC88jAHOJ2aPE7Pw1wv4H/P5s/g8sjp4AnuV1NiWRbitCOZxAiY6hBYPgRBsppkvYnPlXG8zpplNai1fRXn2tTnVinG9y9lxOWe1fMYztcnu76UWYyCtRT6yrJDXFnYRauUHVlMHYc8By+Kzk7srjYPnc3h/f/VvX6a36KTGDHc2z53RXTQuTweRTfIfA8rpVA2pk0otulnLylxmN5bgupPzDYHghrPTNWzZ6FHP/0ANJOsFP/H5PzkJLsNWLzttDnRgZ3J5gS53fW7Onpx0xlNT8JhjdiqDyjjHfmf/ceP7V4Xafu4A2j+YdM5qnnUtlvxsZZjpDB53xDhTM8HfD09NX4zBk00PMpUr43BQbjoX4WTJuODWjT455qAMBgeF9wR6qEalNkLopIxf1RUzDlZwhr7d1ka5JozpSir8ivkxptSLcIPeQWzCB9UonZK/+kaRShVJ8O1AEColQYKBHKtM5f5KKf5ZaP9XLpWRzaUrsqnLG55GEYemvRMJRt6Zdogm/9M5IA2mAfzU4z7mBjwV5x9Wu98COG+H48XeJK9H/EuQkn8pDa/lXyrE2yZZelJ7dlUv817sHofbUBAfZyv2Rbgb7H25vz1rWZq3+cbygTrblsXxKnZgNCdV0eMZcMt7wvQo6mdWYhNDyfIe94BH0RPyj6ZlsxfFbVvqBtZsvoEHVQa/UOLgszY7hvE22IaH860usSfshmJYLM3MDJyMONqFjUWl7hHOsJGlWh/wx+FwTqBjs5LDilHNtudPw9oiDhJHa3C9at/fZGsnrJWBNVUH+9/2oMseYiB7rujkSebBIASGeueIE+jFRlUDA5TeJBnOapMDepubp3rT+er/A/+X33h+813ySYeWYr691lNexJOdBLLb4JAvvfb8VjG53HmPAQ4nh8r94+/Ka5lxg6YHHSRqvnxFbd+45XDPhVvhOtbBxGn+ORgB4IWQevpnapsfCF8KlOdeOKzODWMAmq9NsccMRlNbdsAd8xgytZWC/wn8RDnbDNrzQpHj8Hjq1JNHdGEZwVrSfN720gQf8y+pLqn/eFn1nj5koySQs3nGO+adeh4l9Z8qouhnqZSfe1WWMpZflJ3ZKu5dIpaa+UKsyBgw5gRyOK363nnA0MofvRt2g3ZGA/uYfUAS3/cBLJjgLDsYas9tt56m90FbKk1GecJEiMPt+NKP7yB+rvMgguJniogK1VrRhLr2rGS/Vcz+H4p9nXnaYuNpO4Ib1HzpPh3PeiiEClydf0aQfzrf5wVn+JIeVugMOpM+/fh56bRAYnxnF9zVuDVFFtFxgDHGdLgbjcnQnPIHY2QVvXOoXWXz/ia1F1sHtami12uMudTnJv73yI8n0HXDMWi6QQRPvJSdhPLlr4g7L5vDrTJ7y1f54qdC+79xqOZCLs2SAlm1J9jDE/8W43U1CwKBvKMFDAEoeZeqvzrRzMBOMPZ5q0V4ezeEp+AffYQ9+Mntqvxz3GMt1YQvRQx+pOEIdueYcBHjdqzqhM6FGxzF9oAy0cXioJXDEnPn2MNBXiFrx/PKo7NLjSiQjUr2d+JG+ZLu3cFUcL4+td8dCuhkz2z2v07VflL5c2av3f5BBo/7vt0+P3OYhaKWJjyZDDQS+kiL0m5vUenrSFNJyKdZFWUOynGrncDLHBbKY0WNbzpcqcN7UK193vfcsCyOjJs+Cm06eEhH41vfPakSnfzlBjr9rSHgZdNBeO6x9UD92SprQXq8nmc1Z9eBsgOgmZgFWPlFJFKQBW8RVKtTBpK+hCfhiX/JDobdvNzq5uh6jcStPf/wwpHvCcHb4vfbP7A/6h2DhjNoZW43sUcmT2KPSza32vfSWTWI6JT9dsMc+M1L2U1oWpk8IWgW/MUuWFkDoL/mFQ8CGN0er742Gi4Ttg9Jj+7/Qa7qE42rax9n8ecrjT6s3gk7oBzU9/EgjkbLO/z6BMaMFDsXJcm1FiUATr1T6wTv9CJGhP/BssmD60VteXmojZfdFvf7f6V9f+dk86b8Iy3tRUVFPMRDR1NSrtP0w3+MGpX8MtUPUMF2jlDI2S4QHJEIhZIjwKh3QSipuSwhIJftL3/z86/dLhSsm+pLWhi6gE6qVwAvIx13+euUL9wmoZtaKpIXDGpleX1Jd/JHDfaU4xpuvih1EoTbVUWRF/dGOSayr84XEirRlrcyAbNRY7RYUdFn+GdRuD+JULPVpDEbA0yrtjxUApzRrnRRhgT5+nagQKegI0UEESlS+MdHvHGDRv9Pv1HItXPGkaWSPFt+Txe8ViprgsCQkvC78/c1dtOyZi6/reV17tcX4IWvM3cW1s7lL3nal+YtXbJ8Of8AvaxYHS0oEjqXOwcHtcHG02a8lAH/engA7n8p2wj82FiQGIN1cBwZtwRIqdO3cZ7H28cpgI1KQ6yUXqCjfviXiflcDhVY5SirIcyb9d724OyNGTPh9VtI8h1Z5D+0yNue0H2xMOi7mV0JYMLRYXnUqMUQVIcZo0y0JtYSkWJTSE9iwqTiSeO2Qe9PQ0pfakxEE6wofhc9DkXMOIGTOG4LMeJJgRT5uElyQB6eB4CazUMncDdcPro5lvd33iflsc30Xsu4LHd2MoSs8AvPqMbphMryppnuWf+uAvPRQA9lnh/0M9gHsyx+V1yvj7sOWDVZfOGWUtxc5prlMpfhpVsKvrPgRGvonNy2AjVT393kjzZ3hShnYqFrrbJd2lIomiedJZ0H7nOSsyvcPSq1rST2mBOTX1pkhUK13l9Y7FQx3NnHsjkL/JkZ9sK9z6TvhjsuTuuvR8rtNWFP3rOMlVefvbSfKnoG1eE3aU0hF3Q3VQfgp8yn8FNgs14dFGrNPZH3fxLa6c4X5JdkVKWaU3yZep3dG03irHlX5WgqD/M8rR4Wlte6oICn6BXmlAxNSKUmetNMepvHmHT2//2KsjhTN5F+cG0enz8gtE/8/trsPOEuNpDEXV0GtMXWZ0Nbugwud+cr6jwtmbGyRBbQ9elk/kqp0cgwEEcOKA7MrzUjyvlKMbRacizDOSCTAzjz2coEHFy5rRnlcZfSFb7ORKx7t7Lq05dVhrvUj7y8Hvn7LzmvzvzFyt9m/qCrUx2VJ3oXqz9sgrkN7k+43GZ3TkNZk+ZXYwvl+JR7IttGRc5U0WAKJ1+U9ivcvoyiPTjOadLsHQDOzCwvTBNL0gpFb7gJ38AWa6Gq1ZAcrZquDlWdQ5l5lVLJgdT6HjIl8WMV6iuzE2xpq0DiZ5A67ya84y+1mbMFOCUVT/m/L9fm7BaPnbh3THsH9NZ/wkPhTczVXnoSpSc+WpBQ3LI/CqfL3oJ3178tIGP2w6zAfSgvftZO+DMEQT/JzNsBd8wExAh/HPPaHAJWlzQrw9tDrcYUh9327MfWDbvZB/0nFRKfGcHCPrlje3FZF+HFmclDkQTa5QEib/IYPFO6M0q3Np1NySletbqx+uxb+bhEpZ/V13mny/vH8juBYGGHbEc/xl5fx8CH/ymf0wQY8v+Z+zAFYs425KH8S0oPgATBOHNHz195C/+SYE66VdEtP8iFfYX/rWtnsd8n+aI+uJW280YueSVLp0H45kQeKuPFpOFFf3vHvPvE7jYRGI9UZVPWw1zY+P4rSOS8pFSqysBX8439SvsNvUC5VfMywXa7qLDipSM5qfaZkyEOoLMAlTAi3SUD7vhg8WHG+1+fGjjDb14czAGwOoenhWwDALciy4XUXjFsfuxVysRQrv3p5bAvslxW7m7nOzvzYovroQDxvAwBjC6iRe/ZZ923ksR3b4G3GrfqYNw6DW+D30eMsGOjH/iViQsGA5Dc5ENm3NBtQ69vTNiV7RXnzWsN8/jzsc/zk2qej329K1g7Eq39gukYU/Io3ji9cS6PLe4XLXlb0PuHHzaBpXrDPEA+OctaLo2+Z94PTJYHSE4JCvUZCFMbFU6F3pGJGxHkkfFVzYVzFHOUp54gYMQBYgvnAGe4BhKbylVzcufrttQO9IOrqvuOq6NZhfNgej64CttZugxcSSjtHVApXwhekKj0JLtyamr4pSIoVyo+tZ96ApXMHi6HFyDT4RSUP4QVFvomo+XTL7W/2h1Rssu7mnvpJt6dMJwu6JNUujVKdzJk5dSOs29VN65eFQ2BmX7V5BYbLKol4TSWp7WcnRRSvGp1g+Hs21PtkKh2RTvdVgOpS50uCezc6ReffSveM4eZA97onfllTQaV+ZyyH5oZ480vXjhUnV6b9Hkc29vsMN3ftdX5YVJ83/glFUbe9ragxqNbFLqI75lCMEqu7JsW5+38pcjfFdsv9ZEfa1dHlbKmK6M+Z9XvCtiYkGcRen7WbpvsGLe7JyONC+tqvWTpGvlkIxL7oge1SckP8rra20FP+7p4C4jJx4TE7h/uK/SkHAKhZUmSKoO42wTVmNRQuKTaR9SaFCBVDG25CcRlOOwr3xp2ZWK71jOSITYeEyjtjy2OPRS81ANsK2A9b45txjIguvZ/sceHi3tpuXu3rkUmm53s32/bO2UDjm2cArx5rB/Wn3D6/5kVAfOx4LVzLK3UpwS2IWUojMMSR9PCjwSvQoLr6ImQapsOnualCwQ69cXXJqaPL/u7CgQZ7F1DJubzOKKASE/ZDCF6UzbV0VBaKChsOUlTo29WnhJMP3Yfnc8yTjfrFSyiJMsMfOXKtjctKwnNDVopfHtyAje3oiHvv9/Ms4/Pt3RmCFnHgzQd6mdnCPwKmt3rqgRC/o2wBGW3kTXxnIpb5BwXd4is/RbJJwpqzyTfeG79v00/Dp34nRm363nNeErz2//sUyj6uXDKJ4ZWTnZDjjFgLBJiFn6JeMknktbMnAreWCPZYE50Ppiunk9dELmtSG2XVpQEtXZ7kULwOP2H3exdjQpQQvhrFzgldkm5vJy0hyX4LG2UsHE9yRn+sXtNwlNrvzFiUYmlUKBT/8AGftubfsFWq14UEHF62ekh/iqpq5hAyyCBMNHu9HemXM1/BcK7YyB8v5ub4QT/uZNx6Y+bU9+pkfiuCfz6CHoXYYaLCCxtNnTR99iuW/Sdx4urL+X4N6Tsl92fMbJqP5t9Y/PcEf7/QRxaNn4b5nFzubw8LjePNzb+x7eA5KNcr3kmnZtLX0deIFrY1RuN94L7s2K9tW29oHnhJ72+3t56r9vjBpKIGkcUCtbUB6efA7KyEqytE9yFAKDuY55/47S3UmDEw3nFb4ncGRPf/i4S0LXeiTlBwkK7W7omPIjHhA8ceGMbIPkO89jXf3mzm0DGURnludRVYmJzuqTQ26pWt9A7zdSvnXK/4i8pIsZZfeSq7xxzsWxnuP2uYDubr55ehn1hw7MZrLxbk4793BIuZJ6r+IXt8NVQAQgATTLJTq2jWYhNgTpZbY1N/DM2FTSN9GOTvGOTTdTW8omf2Tx9PRpTquaquc9L4/PDVL7KV/kqX/VSvVQv1csPBIU8UuYwxpQaaklM8dIv51wFKDZWZhdTQi1xivQ0/pFSfcTKPEpKZUjTxtJyxbtSpgrS/Oxc1Fw1V80Nc+8BVfhVYWqVWqVW+U3SliZ/rRa6e4kezOnlsxjExgmqic2dmC+hP1s5VHF2EFovWX7QOjjrnc6F92HdyjrUPX0/ie5rcugvMJmd2FsM6sg8uZUBWjxWQDuCpa1WqFq/VLnKwILpK9+x4Bqdw1umIG7SwuCSX19XISDrWUBWtew4QTSrRe6JFap5hyzYMUGgbgznhUlo4cDi6ZkqX/xYt3TWu6r7qmLBk45sMg/eJ1YOrUyebA9TsfJH+2sdmPLVeHXmq1cut8wgIPEArdIHz6PDgCAvL+40oHleM7Q0m/HFU8R45Nkr1Cod6EMTm56sdt/Qv0BAscFgTj3ygHpEPWwxSNBIjXjIq86R/4a6+7z8cVRgMhfF43AlY7kCVEZKKqcKqqQaaqWJNIkm01SaJqb/1YRvb9/mbr2ks60rvuoLAJYFuxvO/JFi6gIZgAXoLFoHqw3UCN8AeAMVMP1mr4N2y58cisFO070QyieT/9FyEJBblZ3LnAOKNBlKk5BLolqH7qWcA1A/itjLEHtxEEpqdZAmKbMePA7GgbrZCTUipVKUhGZVBoayIXYwTJFB2madEvYyVC0cWgmYm7GH5q59HItMJ7sWS0TqM6JVwu436A6f3Eg9ti75WrDSi+7kaGuhJ3dTz7BVu5bY2GGq+z4TT6wbFxpYozYXTVNU7S+eU0/mbLuKIW/mu5Lj1Gv4aht+w+0SHrWXQnUYtt3GxoTQMrtJvtG0RnXJDxLis8vBIoWxtoATp547rC136DJ0ZFIfIBs28kEwUhUmnY+GjcVyc41oaUNJraq/INlKVUFkwod15NF0qlAJE/ewUoarRAzGNHJNMbZsqO3HJxKnPgJTR0eeNgf9NTvz2hCDBhvRgj/e11f5ZEtL0F2dudE6Rmz4qXrt5vQja1iZuowmT/ug/haSed1v0GAjWvDH6r5SZUv/GSLbU0vyhFgzw8jnUn/W7LVpMtAP/cRmmFcAPH1sW4Prn3fefwtySjPDXg1oggIACPB7mDWnPfJREiR130Zmulau7sdbww45YSaywb1QMfI4U7qfEuwRigYkMjUZXCjIfMMiORiGCrZAs5GCnDNCmA8ELhZnfkw/AEepDQBjS1C6RSACHoiDVqsMvzEPrkiBdsfQJstlDVg+Gm0IB3EqhLAxZSPAZhVCbMRa/kjKPI1MDPFnBntg5NvAh9zG+wN1LzrpBABqS27Nw+8uGTfQ55aQIQA2pkGAnQYP/P58eJVGn/i7VPlGP34W26Qqu21kZPS2qjaVISFKnJDfhiPVAoSJ+9HwQlEbqdqRLe5Gw1ethHDYupNL9hmFTeKSHPkqf/RUqZajwGa4Ym1xhOwIXcx18br9x+Ivznso+tHgPuRpYpbM8ot+fIex5UM86wbQEqivDSSwIQ1O8MEwXlfEvGjd018SPnV9YCKP0yhmjd+5bUOY5Pe1p/QaXSMPah1esNtH3OMTJP6Sw1s6v181Txoe8sPY8uwkTvFJ+UabGqdbach2w+oYPlx32wG+bReFMLpzuKqmuiUpMtK2b1Fk/7PRJ1bJ4Zbo+zS8sFq012l/8+1QwzXGsb7kx8TmT+kyfZ0qodupMmy7pvrrxK5QxaA6jmEKwFSN5+jHIFrQF3bzPV/yJYOp6McgWry+LyFNEtaLsW93nAS6y/t1h74EggB8nUinxdjoo/lD4+IxoAB0sAIDwuIAOBnR+DICm4xeRqFHWC9jEGrgZSy4W/cyDViZ8TJNCGW+VA/++Iyk0czQwIqXIPrcKtwbygBcAMlqVClQLU6jApWUimQooaRQplHj7lVrNQjmqdk2+Gx9Z2s7PWZFGq6vJFKjnkKdnUQqUbySXKR6BbZaYMcOthp9HpL5nEKTSu3LpStRT8o5Hm8ibUd3G4S38Prz8O4NsCH904oUkjxtbT6hjdIrtSaqr0ySq/OiPp5UByVbyLlPpt4slCtRFDoQoanC+doVRHu7VHtAQenta1L4wRU1az/PBAf1LJddf70Zgbpkdo30/R8knQBHV6O4otBeRfZZxIlAMWevuSgx4JrrXAm5cXfDTbfcns3g+0cr5e2OuxTuW2y/A3z8y3eeg+cNeqDMkCDB3dpQfxtDQqj4vHLVqvSIJlUjxhuxauvBdXMIXJ/ooUbNWmipydhYsyP8yvFaJZtosikm6TXVQSn+kypNug4ZMk3Tpt30eRQW/nFczjwOLcazNJgZDv5fWLNJg2gSLZz00SefGdKHLTu7sbAZ3yYXzKULTRgJj0040IYOcuULI2YQF4ccFumiS/r8pN8RO+1y2hka4L4OUmljHTKFSqMzmCw2h8vjC4QisUQqkyuUriq1Ruvm7uGp0xu8jCZvs8Vqszt8fPkGACEYiXExvFlO0fKabUVYer30yo0nV7ZVCmwRkRLbp+WA1Ufm6NKp28woRnlehWGxOVweXyAUiSVSmVyhVKk1Wp3eYDSZVyu7x9F3OVc8+wyvz7/u2X8PiMMTiCQyhUqjM5gsNofL4wuEIrFEKpMrlCq1RquLBaLM98ivhgz7Lb3BaDJDFqvN7nC63B6vz2+nD3cWcAOxqJEiN/3+fDpbT6NWpzs0R1qX47DT2TVW8s3uAs4Lx/RfXXz/p94OIPPmuNUX13y4n4UogSc9TEWBre1/RYedoof1mNNty1xzbHs3wT9iuMi3bL9kcdp0JcW08n/spRtFqyj14O0V3lnzeL/OcDn5Qtz/M4GrflqVNbu0VHESTEhy2hVzyGBZ5LORq5L4CifwRPut5rBTFImexQ/zpZTTm5ajRabzeYJ/M30EW0KW9zZ7SB/bCHiCEcM1mmIeXfPobxgp4p26hJPIlR2HvQ93bmpPwIZfHY8aK4qjuQ0xNziTWTiARYs7/2i8TMdb5u1uAdcDPw4U+U5IUGoRmOUyfU5hq9XlkMB/4aa/dGyWLlJB1wiXlgwdCV6XYuAMDtX3WO5AH8zrdbQ6+IKLbfkv7kpSY8yBVhlPy7E/sHvlsFW/KJxloy2RdfUJhvJGH2p4+eTJcbIRbCaaKRzmcjzqmMUMdNs8HL7lPmkdos/nN7c3t7fHf/xj3z/vdNr9r+czs6wWB55u1zMM/frp0+la9tPpgu7/ytsrodU+Vu3JLLxkKwWc6G2y5Cd3RNXwdeZjgeofKGFDEuYadAjXvlZNpL6FIkb1lRo2+JT5GFAFbp5jNHSdBDFHxSL5/FcIGNX0fwj/Amw5mYMYrTgskOSaTH2ZlDhbzQ1ZMYWypjuhIk+cy0kd42vRHE85xuz3WSgEbTNiRPEtawGnwzMPZY7gJWgHBAbJ7nUIHR6NgsapozU3YYAQV6C/6wuAtSKaO0P1FavsSornkYEofsRcmPuHV1/No/Jb1S/RqSihquZg4BUp4kJcjpB0QCO94RJLQOlyrwk1LdJT5CBWUjHQE1XYINSWktEsBFFWivfSFaV1Kg6zVLQ2TyXoiIVPvFG0Es1p7JgZg7jH8glmwYrRY9RACRsaSpXB/gVI06r0Zqj4TZ2A3UvxHm78/yBpBvEc58zl1f1ua3RYDrF9n9sb6KKJg9nNcXUK8Nx5vnKBYQDo9z1qRCixHVTqKemh1V80oR4udIZkHM2SCo2Bg1SPgEzigueJQX1RaBIAXvcKT4ykbXAUSWQv5UXwf5pHTsTp4XNPC4PEcO2pn8JdeIH90xp0injd9LQkJtXnF2j6r6Ov96t/rxchLAUA";var Mu="data:font/woff2;base64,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";var wu=!1;function bo(){if(wu||typeof document>"u")return;wu=!0;let s=document.createElement("style");s.dataset.plan3d="fonts",s.textContent=`
    @font-face { font-family: 'P3D Mono'; font-style: normal; font-weight: 400; font-display: swap; src: url(${bu}) format('woff2'); }
    @font-face { font-family: 'P3D Mono'; font-style: normal; font-weight: 700; font-display: swap; src: url(${Mu}) format('woff2'); }`,document.head.appendChild(s)}var Tp=Re`
  :host {
    --p3d-bg: #0b131d;
    --p3d-bg-deep: #0b131d;
    --p3d-panel: #131e2c;
    --p3d-panel-2: #1a2738;
    --p3d-hover: #1f2e42;
    --p3d-border: #26364b;
    --p3d-text: #e6edf5;
    --p3d-muted: #8fa0b4;
    --p3d-dim: #5f7088;
    --p3d-accent: #2ec4b0;
    --p3d-accent-ink: #06201c;
    --p3d-accent-soft: #123a37;
    --p3d-head: #08101a;
    --p3d-head-line: #1a2738;
    --p3d-head-ink: #c9d5e3;
    --p3d-head-on: #ffffff;
    --p3d-ok: #45d38a;
    --p3d-ok-bg: #123524;
    --p3d-warn: #f0b24a;
    --p3d-warn-bg: #3b2b0c;
    --p3d-danger: #ff7a86;
    --p3d-danger-bg: #40161c;
    --p3d-radius: 9px;
    --p3d-shadow: 0 1px 2px rgba(0, 0, 0, 0.4), 0 6px 20px rgba(0, 0, 0, 0.25);
    --p3d-font: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    --p3d-mono: 'JetBrains Mono', 'P3D Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-family: var(--p3d-font);
    color: var(--p3d-text);
    font-size: 13.5px;
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
  }
  :host([ui='light']) {
    --p3d-bg: #f3f6f9;
    --p3d-bg-deep: #f3f6f9;
    --p3d-panel: #ffffff;
    --p3d-panel-2: #eef2f6;
    --p3d-hover: #e8edf3;
    --p3d-border: #dde4ec;
    --p3d-text: #14202e;
    --p3d-muted: #5d6b7c;
    --p3d-dim: #8a97a8;
    --p3d-accent: #0c8f80;
    --p3d-accent-ink: #ffffff;
    --p3d-accent-soft: #dff4f0;
    --p3d-head: #0f1b2b;
    --p3d-head-line: #22344b;
    --p3d-ok: #178a4f;
    --p3d-ok-bg: #dcf3e6;
    --p3d-warn: #b26a00;
    --p3d-warn-bg: #fdecc8;
    --p3d-danger: #c22f3d;
    --p3d-danger-bg: #fbdfe2;
    --p3d-shadow: 0 1px 2px rgba(15, 27, 43, 0.06), 0 6px 20px rgba(15, 27, 43, 0.05);
  }
`,gr=Re`
  * {
    box-sizing: border-box;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }
  button {
    cursor: pointer;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 13px;
    border-radius: var(--p3d-radius);
    border: 1px solid var(--p3d-border);
    background: var(--p3d-panel);
    font-weight: 600;
    white-space: nowrap;
    transition: background 0.12s, border-color 0.12s, color 0.12s, box-shadow 0.12s;
  }
  .btn:hover {
    background: var(--p3d-panel-2);
  }
  .btn.primary {
    background: var(--p3d-accent);
    border-color: var(--p3d-accent);
    color: var(--p3d-accent-ink);
  }
  .btn.primary:hover {
    filter: brightness(1.08);
  }
  .btn.ghost {
    background: none;
    border-color: transparent;
  }
  .btn.ghost:hover {
    background: var(--p3d-hover);
  }
  .btn.on {
    background: var(--p3d-accent-soft);
    border-color: var(--p3d-accent);
    color: var(--p3d-accent);
  }
  .btn.danger {
    color: var(--p3d-danger);
  }
  .btn.danger:hover {
    border-color: var(--p3d-danger);
    background: var(--p3d-danger-bg);
  }
  .btn[disabled] {
    opacity: 0.4;
    pointer-events: none;
  }
  .icon-btn {
    width: 34px;
    padding: 0;
    justify-content: center;
  }
  .btn svg,
  .tb svg {
    flex: none;
  }
  input[type='text'],
  input[type='number'],
  input[type='search'],
  select,
  textarea {
    width: 100%;
    height: 34px;
    padding: 0 10px;
    border-radius: var(--p3d-radius);
    border: 1px solid var(--p3d-border);
    background: var(--p3d-panel);
    outline: none;
    transition: border-color 0.12s, box-shadow 0.12s;
  }
  textarea {
    height: auto;
    padding: 8px 10px;
  }
  input:focus,
  select:focus,
  textarea:focus {
    border-color: var(--p3d-accent);
    box-shadow: 0 0 0 3px var(--p3d-accent-soft);
  }
  input[type='range'] {
    width: 100%;
    accent-color: var(--p3d-accent);
  }
  input[type='checkbox'] {
    accent-color: var(--p3d-accent);
    width: 16px;
    height: 16px;
  }
  label.field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    color: var(--p3d-muted);
    font-size: 12px;
    font-weight: 500;
    min-width: 0;
  }
  label.field > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .grid2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .grid3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 8px;
  }
  .muted {
    color: var(--p3d-muted);
  }
  .sep {
    height: 1px;
    background: var(--p3d-border);
    margin: 10px 0;
  }
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-thumb {
    background: var(--p3d-border);
    border-radius: 4px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
`,_r=[Tp,gr],hn={neon:{background:791067,ground:1120292,floor:4541803,floorTint:.22,wall:2764869,wallBottom:2435644,wallTop:6977695,wallOpacity:.92,wallEdge:8245247,wallEdgeOpacity:.7,furnitureMode:"neon",exposure:1.05,edgeOpacity:.9,glass:8245247,ambient:.7,hemi:.45,bloom:{strength:.42,radius:.5,threshold:.62},label:"#c0caf5",grid:2304056},day:{background:15001840,ground:13620704,floor:15659253,floorTint:.28,wall:16053752,wallBottom:13225948,wallTop:16448509,wallOpacity:.97,wallEdge:5989751,wallEdgeOpacity:.65,furnitureMode:"solid",edgeOpacity:.45,glass:8245247,ambient:.45,hemi:.4,exposure:.85,bloom:{strength:.35,radius:.4,threshold:.6},label:"#1f2335",grid:13620706}};var Su={select:"M5 3l13 8-6 1.5L9 19z",rect:"M4 6h16v12H4z",poly:"M5 18L4 8l7-4 9 5-3 9z",pan:"M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3",ruler:"M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2",undo:"M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3",redo:"M15 14l5-5-5-5M20 9H9a5 5 0 000 10h3",plus:"M12 5v14M5 12h14",trash:"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",copy:"M8 8h12v12H8zM4 16V4h12",download:"M12 4v11M7 10l5 5 5-5M5 20h14",upload:"M12 20V9M7 14l5-5 5 5M5 4h14",image:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01",cube:"M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12L4 7.5M12 12v9",map:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",split:"M4 5h16v14H4zM12 5v14",live:"M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0M6.3 6.3a8 8 0 000 11.4M17.7 6.3a8 8 0 010 11.4M8.8 8.8a4.5 4.5 0 000 6.4M15.2 8.8a4.5 4.5 0 010 6.4",sun:"M12 12m-4 0a4 4 0 108 0 4 4 0 10-8 0M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",moon:"M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z",menu:"M4 6h16M4 12h16M4 18h16",check:"M5 12l5 5 9-10",dots:"M5 12h.01M12 12h.01M19 12h.01",layers:"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5",fit:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",close:"M6 6l12 12M18 6L6 18",edit:"M4 20h4L19 9l-4-4L4 16zM14 6l4 4",sofa:"M4 11V8a2 2 0 012-2h12a2 2 0 012 2v3M3 11h4v3h10v-3h4v6H3zM5 17v2M19 17v2",bulb:"M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z",door:"M6 3h10v18H6zM16 5l3 1v14l-3 1M13 12h.01",sensor:"M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0M7 7a7 7 0 000 10M17 7a7 7 0 010 10"};function zt(s,t=16){return V`<svg width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${Su[s]||Su.dots} /></svg>`}var _h="170",Ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ap=0,Eu=1,Rp=2;var Vd=1,Cp=2,Yn=3,xi=0,Ze=1,wn=2,Un=0,Ts=1,Is=2,Tu=3,Au=4,Pp=5,Fi=100,Ip=101,Lp=102,kp=103,Dp=104,Up=200,Np=201,Op=202,Fp=203,Yl=204,Zl=205,Bp=206,zp=207,$p=208,Vp=209,Hp=210,Gp=211,Wp=212,Xp=213,qp=214,Kl=0,Jl=1,jl=2,Ls=3,Ql=4,tc=5,ec=6,nc=7,Hd=0,Yp=1,Zp=2,_i=0,xh=1,yh=2,vh=3,ji=4,Kp=5,bh=6,Mh=7;var Gd=300,ks=301,Ds=302,Ir=303,ic=304,La=306,Us=1e3,zi=1001,sc=1002,En=1003,Jp=1004;var Mo=1005;var Dn=1006,fl=1007;var $i=1008;var jn=1009,Wd=1010,Xd=1011,Lr=1012,wh=1013,Vi=1014,Zn=1015,on=1016,Sh=1017,Eh=1018,Ns=1020,qd=35902,Yd=1021,Zd=1022,Sn=1023,Kd=1024,Jd=1025,As=1026,Os=1027,jd=1028,Th=1029,Qd=1030,Ah=1031;var Rh=1033,ta=33776,ea=33777,na=33778,ia=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,_c=37813,xc=37814,yc=37815,vc=37816,bc=37817,Mc=37818,wc=37819,Sc=37820,Ec=37821,sa=36492,Tc=36494,Ac=36495,tf=36283,Rc=36284,Cc=36285,Pc=36286;var ra=2300,Ic=2301,pl=2302,Ru=2400,Cu=2401,Pu=2402;var jp=3200,Qp=3201;var ef=0,tm=1,mi="",be="srgb",Js="srgb-linear",ka="linear",ee="srgb";var cs=7680;var Iu=519,em=512,nm=513,im=514,nf=515,sm=516,rm=517,om=518,am=519,Lu=35044;var ku="300 es",Kn=2e3,oa=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Rs=Math.PI/180,kr=180/Math.PI;function Qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function Ch(s,t){return(s%t+t)%t}function lm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function cm(s,t,e){return s!==t?(e-s)/(t-s):0}function Tr(s,t,e){return(1-e)*s+e*t}function hm(s,t,e,n){return Tr(s,t,1-Math.exp(-e*n))}function um(s,t=1){return t-Math.abs(Ch(s,t*2)-t)}function dm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function fm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function pm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function mm(s,t){return s+Math.random()*(t-s)}function gm(s){return s*(.5-Math.random())}function _m(s){s!==void 0&&(Du=s);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(s){return s*Rs}function ym(s){return s*kr}function vm(s){return(s&s-1)===0&&s!==0}function bm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wm(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*c,l*u,l*d,a*h);break;case"YZY":s.set(l*d,a*c,l*u,a*h);break;case"ZXZ":s.set(l*u,l*d,a*c,a*h);break;case"XZX":s.set(a*c,l*p,l*f,a*h);break;case"YXY":s.set(l*f,a*c,l*p,a*h);break;case"ZYZ":s.set(l*p,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ws(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var sf={DEG2RAD:Rs,RAD2DEG:kr,generateUUID:Qi,clamp:Ce,euclideanModulo:Ch,mapLinear:lm,inverseLerp:cm,lerp:Tr,damp:hm,pingpong:um,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:_m,degToRad:xm,radToDeg:ym,isPowerOfTwo:vm,ceilPowerOfTwo:bm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:wm,normalize:Ge,denormalize:ws},Q=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class s{constructor(t,e,n,i,r,o,a,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h)}set(t,e,n,i,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],m=i[6],y=i[1],v=i[4],x=i[7],R=i[2],E=i[5],T=i[8];return r[0]=o*_+a*y+l*R,r[3]=o*g+a*v+l*E,r[6]=o*m+a*x+l*T,r[1]=h*_+c*y+u*R,r[4]=h*g+c*v+u*E,r[7]=h*m+c*x+u*T,r[2]=d*_+f*y+p*R,r[5]=d*g+f*v+p*E,r[8]=d*m+f*x+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(i*h-c*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(c*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-h*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-i*h,i*l,-i*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ml.makeScale(t,e)),this}rotate(t){return this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ml=new Nt;function rf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sm(){let s=aa("canvas");return s.style.display="block",s}var Uu={};function Sr(s){s in Uu||(Uu[s]=!0,console.warn(s))}function Em(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tm(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Am(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?ka:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Nu=[.64,.33,.3,.6,.15,.06],Ou=[.2126,.7152,.0722],Fu=[.3127,.329],Bu=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[Js]:{primaries:Nu,whitePoint:Fu,transfer:ka,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:Ou,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:Nu,whitePoint:Fu,transfer:ee,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:Ou,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});var hs,Lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=aa("canvas")),hs.width=t.width,hs.height=t.height;let n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(gl(i[o].image)):r.push(gl(i[o]))}else r=gl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cm=0,rn=class s extends Qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=zi,i=zi,r=Dn,o=$i,a=Sn,l=jn,h=s.DEFAULT_ANISOTROPY,c=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Qi(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Gd;rn.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,x=(f+1)/2,R=(m+1)/2,E=(c+d)/4,T=(u+_)/4,P=(p+g)/4;return v>x&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=T/n):x>R?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=T/r,i=P/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==d||h!==f||c!==p){let g=1-a,m=l*d+h*f+c*p+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let R=Math.sqrt(v),E=Math.atan2(R,m*y);g=Math.sin(g*E)/R,a=Math.sin(a*E)/R}let x=a*y;if(l=l*g+d*x,h=h*g+f*x,c=c*g+p*x,u=u*g+_*x,g===1-a){let R=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=R,h*=R,c*=R,u*=R}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*i-a*n),c=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=i+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new C,$u=new Tn,dn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),So.subVectors(this.max,xr),us.subVectors(t.a,xr),ds.subVectors(t.b,xr),fs.subVectors(t.c,xr),ci.subVectors(ds,us),hi.subVectors(fs,ds),Ii.subVectors(us,fs);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!xl(e,us,ds,fs,So)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,us,ds,fs,So))?!1:(Eo.crossVectors(ci,hi),e=[Eo.x,Eo.y,Eo.z],xl(e,us,ds,fs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new C,new C,new C,new C,new C,new C,new C,new C],yn=new C,wo=new dn,us=new C,ds=new C,fs=new C,ci=new C,hi=new C,Ii=new C,xr=new C,So=new C,Eo=new C,Li=new C;function xl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Li.fromArray(s,r);let a=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),l=t.dot(Li),h=e.dot(Li),c=n.dot(Li);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Pm=new dn,yr=new C,yl=new C,Hi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(yl)),this.expandByPoint(yr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new C,vl=new C,To=new C,ui=new C,bl=new C,Ao=new C,Ml=new C,yi=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vl.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=ui.dot(this.direction),l=-ui.dot(To),h=ui.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let _=1/c;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vl).addScaledVector(To,d),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,r){bl.subVectors(e,t),Ao.subVectors(n,t),Ml.crossVectors(bl,Ao);let o=this.direction.dot(Ml),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let l=a*this.direction.dot(Ao.crossVectors(ui,Ao));if(l<0)return null;let h=a*this.direction.dot(bl.cross(ui));if(h<0||l+h>o)return null;let c=-a*ui.dot(Ml);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,n,i,r,o,a,l,h,c,u,d,f,p,_,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h,c,u,d,f,p,_,g)}set(t,e,n,i,r,o,a,l,h,c,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=a*c,_=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-_*h,e[9]=-a*l,e[2]=_-d*h,e[6]=p+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,_=h*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,_=h*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=_-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=a*c,_=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+_,e[1]=l*u,e[5]=_*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,p=a*l,_=a*h;e[0]=l*c,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*h,p=a*l,_=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+_,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Lm)}lookAt(t,e,n){let i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),di.crossVectors(n,nn),di.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),di.crossVectors(n,nn)),di.normalize(),Ro.crossVectors(nn,di),i[0]=di.x,i[4]=Ro.x,i[8]=nn.x,i[1]=di.y,i[5]=Ro.y,i[9]=nn.y,i[2]=di.z,i[6]=Ro.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],v=n[7],x=n[11],R=n[15],E=i[0],T=i[4],P=i[8],w=i[12],M=i[1],I=i[5],F=i[9],N=i[13],B=i[2],K=i[6],H=i[10],nt=i[14],G=i[3],ot=i[7],mt=i[11],Tt=i[15];return r[0]=o*E+a*M+l*B+h*G,r[4]=o*T+a*I+l*K+h*ot,r[8]=o*P+a*F+l*H+h*mt,r[12]=o*w+a*N+l*nt+h*Tt,r[1]=c*E+u*M+d*B+f*G,r[5]=c*T+u*I+d*K+f*ot,r[9]=c*P+u*F+d*H+f*mt,r[13]=c*w+u*N+d*nt+f*Tt,r[2]=p*E+_*M+g*B+m*G,r[6]=p*T+_*I+g*K+m*ot,r[10]=p*P+_*F+g*H+m*mt,r[14]=p*w+_*N+g*nt+m*Tt,r[3]=y*E+v*M+x*B+R*G,r[7]=y*T+v*I+x*K+R*ot,r[11]=y*P+v*F+x*H+R*mt,r[15]=y*w+v*N+x*nt+R*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*h*u-r*a*d+n*h*d+i*a*f-n*l*f)+_*(+e*l*f-e*h*d+r*o*d-i*o*f+i*h*c-r*l*c)+g*(+e*h*u-e*a*f-r*o*u+n*o*f+r*a*c-n*h*c)+m*(-i*a*c-e*l*u+e*a*d+i*o*u-n*o*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=u*g*h-_*d*h+_*l*f-a*g*f-u*l*m+a*d*m,v=p*d*h-c*g*h-p*l*f+o*g*f+c*l*m-o*d*m,x=c*_*h-p*u*h+p*a*f-o*_*f-c*a*m+o*u*m,R=p*u*l-c*_*l-p*a*d+o*_*d+c*a*g-o*u*g,E=e*y+n*v+i*x+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(_*d*r-u*g*r-_*i*f+n*g*f+u*i*m-n*d*m)*T,t[2]=(a*g*r-_*l*r+_*i*h-n*g*h-a*i*m+n*l*m)*T,t[3]=(u*l*r-a*d*r-u*i*h+n*d*h+a*i*f-n*l*f)*T,t[4]=v*T,t[5]=(c*g*r-p*d*r+p*i*f-e*g*f-c*i*m+e*d*m)*T,t[6]=(p*l*r-o*g*r-p*i*h+e*g*h+o*i*m-e*l*m)*T,t[7]=(o*d*r-c*l*r+c*i*h-e*d*h-o*i*f+e*l*f)*T,t[8]=x*T,t[9]=(p*u*r-c*_*r-p*n*f+e*_*f+c*n*m-e*u*m)*T,t[10]=(o*_*r-p*a*r+p*n*h-e*_*h-o*n*m+e*a*m)*T,t[11]=(c*a*r-o*u*r-c*n*h+e*u*h+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(c*_*i-p*u*i+p*n*d-e*_*d-c*n*g+e*u*g)*T,t[14]=(p*a*i-o*_*i-p*n*l+e*_*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-c*a*i+c*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,_=o*c,g=o*u,m=a*u,y=l*h,v=l*c,x=l*u,R=n.x,E=n.y,T=n.z;return i[0]=(1-(_+m))*R,i[1]=(f+x)*R,i[2]=(p-v)*R,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+m))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(p+v)*T,i[9]=(g-y)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],vn.copy(this);let h=1/r,c=1/o,u=1/a;return vn.elements[0]*=h,vn.elements[1]*=h,vn.elements[2]*=h,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Kn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,p;if(a===Kn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===oa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Kn){let l=this.elements,h=1/(e-t),c=1/(n-i),u=1/(o-r),d=(e+t)*h,f=(n+i)*c,p,_;if(a===Kn)p=(o+r)*u,_=-2*u;else if(a===oa)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new C,vn=new Gt,Im=new C(0,0,0),Lm=new C(1,1,1),di=new C,Ro=new C,nn=new C,Vu=new Gt,Hu=new Tn,Nn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},km=0,Gu=new C,ms=new Tn,Wn=new Gt,Co=new C,vr=new C,Dm=new C,Um=new Tn,Wu=new C(1,0,0),Xu=new C(0,1,0),qu=new C(0,0,1),Yu={type:"added"},Nm={type:"removed"},gs={type:"childadded",child:null},wl={type:"childremoved",child:null},Pe=class s extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Nn,n=new Tn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Nt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(vr,Co,this.up):Wn.lookAt(Co,vr,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(Wn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Pe.DEFAULT_UP=new C(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new C,Xn=new C,Sl=new C,qn=new C,_s=new C,xs=new C,Zu=new C,El=new C,Tl=new C,Al=new C,Rl=new re,Cl=new re,Pl=new re,gi=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Xn.subVectors(n,e),Sl.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Xn),l=bn.dot(Sl),h=Xn.dot(Xn),c=Xn.dot(Sl),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,n),Pl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;_s.subVectors(i,n),xs.subVectors(r,n),El.subVectors(t,n);let l=_s.dot(El),h=xs.dot(El);if(l<=0&&h<=0)return e.copy(n);Tl.subVectors(t,i);let c=_s.dot(Tl),u=xs.dot(Tl);if(c>=0&&u<=c)return e.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(_s,o);Al.subVectors(t,r);let f=_s.dot(Al),p=xs.dot(Al);if(p>=0&&f<=p)return e.copy(r);let _=f*h-l*p;if(_<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(xs,a);let g=c*p-f*u;if(g<=0&&u-c>=0&&f-p>=0)return Zu.subVectors(r,i),a=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector(Zu,a);let m=1/(g+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(_s,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=Ch(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Il(o,r,t+1/3),this.g=Il(o,r,t),this.b=Il(o,r,t-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Wt.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ce(Ve.r*255,0,255))*65536+Math.round(Ce(Ve.g*255,0,255))*256+Math.round(Ce(Ve.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,i=Ve.g,r=Ve.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=be){Wt.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,i=Ve.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Po);let n=Tr(fi.h,Po.h,e),i=Tr(fi.s,Po.s,e),r=Tr(fi.l,Po.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Et;Et.NAMES=of;var Om=0,ti=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Qi(),this.name="",this.blending=Ts,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Zl&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new C,Io=new Q,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lu&&(t.usage=this.usage),t}};var ha=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fm=0,un=new Gt,Ll=new Pe,ys=new C,sn=new dn,br=new dn,Ne=new C,ie=class s extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(sn.min,br.min),sn.expandByPoint(Ne),Ne.addVectors(sn.max,br.max),sn.expandByPoint(Ne)):(sn.expandByPoint(br.min),sn.expandByPoint(br.max))}sn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Ne.fromBufferAttribute(a,h),l&&(ys.fromBufferAttribute(t,h),Ne.add(ys)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let h=new C,c=new C,u=new C,d=new Q,f=new Q,p=new Q,_=new C,g=new C;function m(P,w,M){h.fromBufferAttribute(n,P),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),c.sub(h),u.sub(h),f.sub(d),p.sub(d);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(I),a[P].add(_),a[w].add(_),a[M].add(_),l[P].add(g),l[w].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let M=y[P],I=M.start,F=M.count;for(let N=I,B=I+F;N<B;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new C,x=new C,R=new C,E=new C;function T(P){R.fromBufferAttribute(i,P),E.copy(R);let w=a[P];v.copy(w),v.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(E,w);let I=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,I)}for(let P=0,w=y.length;P<w;++P){let M=y[P],I=M.start,F=M.count;for(let N=I,B=I+F;N<B;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,h=new C,c=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let m=0;m<c;m++)d[p++]=h[f++]}return new Ae(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ku=new Gt,ki=new yi,Lo=new Hi,Ju=new C,ko=new C,Do=new C,Uo=new C,kl=new C,No=new C,ju=new C,Oo=new C,jt=class extends Pe{constructor(t=new ie,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(kl.fromBufferAttribute(u,t),o?No.addScaledVector(kl,c):No.addScaledVector(kl.sub(e),c))}e.add(No)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Lo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Lo,Ju)===null||ki.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Ku.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,R=v;x<R;x+=3){let E=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);i=Fo(this,m,t,n,h,c,u,E,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);i=Fo(this,o,t,n,h,c,u,y,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,R=v;x<R;x+=3){let E=x,T=x+1,P=x+2;i=Fo(this,m,t,n,h,c,u,E,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,v=g+1,x=g+2;i=Fo(this,o,t,n,h,c,u,y,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Bm(s,t,e,n,i,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===xi,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Oo);return h<e.near||h>e.far?null:{distance:h,point:Oo.clone(),object:s}}function Fo(s,t,e,n,i,r,o,a,l,h){s.getVertexPosition(a,ko),s.getVertexPosition(l,Do),s.getVertexPosition(h,Uo);let c=Bm(s,t,e,n,ko,Do,Uo,ju);if(c){let u=new C;gi.getBarycoord(ju,ko,Do,Uo,u),i&&(c.uv=gi.getInterpolatedAttribute(i,a,l,h,u,new Q)),r&&(c.uv1=gi.getInterpolatedAttribute(r,a,l,h,u,new Q)),o&&(c.normal=gi.getInterpolatedAttribute(o,a,l,h,u,new C),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new C,materialIndex:0};gi.getNormal(ko,Do,Uo,d.normal),c.face=d,c.barycoord=u}return c}var Ke=class s extends ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(u,2));function p(_,g,m,y,v,x,R,E,T,P,w){let M=x/T,I=R/P,F=x/2,N=R/2,B=E/2,K=T+1,H=P+1,nt=0,G=0,ot=new C;for(let mt=0;mt<H;mt++){let Tt=mt*I-N;for(let Vt=0;Vt<K;Vt++){let ae=Vt*M-F;ot[_]=ae*y,ot[g]=Tt*v,ot[m]=B,h.push(ot.x,ot.y,ot.z),ot[_]=0,ot[g]=0,ot[m]=E>0?1:-1,c.push(ot.x,ot.y,ot.z),u.push(Vt/T),u.push(1-mt/P),nt+=1}}for(let mt=0;mt<P;mt++)for(let Tt=0;Tt<T;Tt++){let Vt=d+Tt+K*mt,ae=d+Tt+K*(mt+1),Y=d+(Tt+1)+K*(mt+1),st=d+(Tt+1)+K*mt;l.push(Vt,ae,st),l.push(ae,Y,st),G+=6}a.addGroup(f,G,w),f+=G,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let n=Fs(s[e]);for(let i in n)t[i]=n[i]}return t}function zm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function af(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var vi={clone:Fs,merge:We},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},da=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new C,Qu=new Q,td=new Q,Oe=class extends da{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,td),e.subVectors(td,Qu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,bs=1,Uc=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Oe(vs,bs,t,e);i.layers=this.layers,this.add(i);let r=new Oe(vs,bs,t,e);r.layers=this.layers,this.add(r);let o=new Oe(vs,bs,t,e);o.layers=this.layers,this.add(o);let a=new Oe(vs,bs,t,e);a.layers=this.layers,this.add(a);let l=new Oe(vs,bs,t,e);l.layers=this.layers,this.add(l);let h=new Oe(vs,bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fa=class extends rn{constructor(t,e,n,i,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new fa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ke(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Un});r.uniforms.tEquirect.value=e;let o=new jt(i,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=Dn),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Dl=new C,Hm=new C,Gm=new Nt,Mn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dl.subVectors(n,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gm.getNormalMatrix(t),i=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Hi,Bo=new C,Ur=class{constructor(t=new Mn,e=new Mn,n=new Mn,i=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],h=i[4],c=i[5],u=i[6],d=i[7],f=i[8],p=i[9],_=i[10],g=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-r,d-h,g-f,x-m).normalize(),n[1].setComponents(l+r,d+h,g+f,x+m).normalize(),n[2].setComponents(l+o,d+c,g+p,x+y).normalize(),n[3].setComponents(l-o,d-c,g-p,x-y).normalize(),n[4].setComponents(l-a,d-u,g-_,x-v).normalize(),e===Kn)n[5].setComponents(l+a,d+u,g+_,x+v).normalize();else if(e===oa)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Bo.x=i.normal.x>0?t.max.x:t.min.x,Bo.y=i.normal.y>0?t.max.y:t.min.y,Bo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wm(s){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,c);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];s.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:i,remove:r,update:o}}var On=class s extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<c;m++){let y=m*d-o;for(let v=0;v<h;v++){let x=v*u-r;p.push(x,-y,0),_.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+h*m,x=y+h*(m+1),R=y+1+h*(m+1),E=y+1+h*m;f.push(v,x,E),f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,o0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,m0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,F0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,G0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,t_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,h_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,d_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,g_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,__=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,w_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Km,alphatest_pars_fragment:Jm,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:o0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:_0,displacementmap_pars_vertex:x0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:b0,colorspace_fragment:M0,colorspace_pars_fragment:w0,envmap_fragment:S0,envmap_common_pars_fragment:E0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:F0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:P0,fog_fragment:I0,fog_pars_fragment:L0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:D0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:N0,lights_pars_begin:O0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:$0,lights_phong_pars_fragment:V0,lights_physical_fragment:H0,lights_physical_pars_fragment:G0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:J0,map_fragment:j0,map_pars_fragment:Q0,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:vg,premultiplied_alpha_fragment:bg,project_vertex:Mg,dithering_fragment:wg,dithering_pars_fragment:Sg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Pg,skinbase_vertex:Ig,skinning_pars_vertex:Lg,skinning_vertex:kg,skinnormal_vertex:Dg,specularmap_fragment:Ug,specularmap_pars_fragment:Ng,tonemapping_fragment:Og,tonemapping_pars_fragment:Fg,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:$g,uv_pars_vertex:Vg,uv_vertex:Hg,worldpos_vertex:Gg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Kg,depth_vert:Jg,depth_frag:jg,distanceRGBA_vert:Qg,distanceRGBA_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:__,meshtoon_frag:x_,points_vert:y_,points_frag:v_,shadow_vert:b_,shadow_frag:M_,sprite_vert:w_,sprite_frag:S_},at={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},kn={basic:{uniforms:We([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:We([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Et(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:We([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:We([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:We([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Et(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:We([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:We([at.points,at.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:We([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:We([at.common,at.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:We([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:We([at.sprite,at.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:We([at.common,at.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:We([at.lights,at.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};kn.physical={uniforms:We([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var zo={r:0,b:0,g:0},Ui=new Nn,E_=new Gt;function T_(s,t,e,n,i,r,o){let a=new Et(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=p(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,v){let x=p(v);x&&(x.isCubeTexture||x.mapping===La)?(c===void 0&&(c=new jt(new Ke(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Fs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Ui)),c.material.toneMapped=Wt.getTransfer(x.colorSpace)!==ee,(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new jt(new On(2,2),new Ie({name:"BackgroundMaterial",uniforms:Fs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=Wt.getTransfer(x.colorSpace)!==ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,v){y.getRGB(zo,af(s)),n.buffers.color.setClear(zo.r,zo.g,zo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:g}}function A_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,I,F,N,B){let K=!1,H=u(N,F,I);r!==H&&(r=H,h(r.object)),K=f(M,N,F,B),K&&p(M,N,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(M,I,F,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function h(M){return s.bindVertexArray(M)}function c(M){return s.deleteVertexArray(M)}function u(M,I,F){let N=F.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let K=B[I.id];K===void 0&&(K={},B[I.id]=K);let H=K[N];return H===void 0&&(H=d(l()),K[N]=H),H}function d(M){let I=[],F=[],N=[];for(let B=0;B<e;B++)I[B]=0,F[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,I,F,N){let B=r.attributes,K=I.attributes,H=0,nt=F.getAttributes();for(let G in nt)if(nt[G].location>=0){let mt=B[G],Tt=K[G];if(Tt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),mt===void 0||mt.attribute!==Tt||Tt&&mt.data!==Tt.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function p(M,I,F,N){let B={},K=I.attributes,H=0,nt=F.getAttributes();for(let G in nt)if(nt[G].location>=0){let mt=K[G];mt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let Tt={};Tt.attribute=mt,mt&&mt.data&&(Tt.data=mt.data),B[G]=Tt,H++}r.attributes=B,r.attributesNum=H,r.index=N}function _(){let M=r.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function g(M){m(M,0)}function m(M,I){let F=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;F[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),B[M]!==I&&(s.vertexAttribDivisor(M,I),B[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let F=0,N=I.length;F<N;F++)I[F]!==M[F]&&(s.disableVertexAttribArray(F),I[F]=0)}function v(M,I,F,N,B,K,H){H===!0?s.vertexAttribIPointer(M,I,F,B,K):s.vertexAttribPointer(M,I,F,N,B,K)}function x(M,I,F,N){_();let B=N.attributes,K=F.getAttributes(),H=I.defaultAttributeValues;for(let nt in K){let G=K[nt];if(G.location>=0){let ot=B[nt];if(ot===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let mt=ot.normalized,Tt=ot.itemSize,Vt=t.get(ot);if(Vt===void 0)continue;let ae=Vt.buffer,Y=Vt.type,st=Vt.bytesPerElement,Mt=Y===s.INT||Y===s.UNSIGNED_INT||ot.gpuType===wh;if(ot.isInterleavedBufferAttribute){let ct=ot.data,Pt=ct.stride,kt=ot.offset;if(ct.isInstancedInterleavedBuffer){for(let Ht=0;Ht<G.locationSize;Ht++)m(G.location+Ht,ct.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Ht=0;Ht<G.locationSize;Ht++)v(G.location+Ht,Tt/G.locationSize,Y,mt,Pt*st,(kt+Tt/G.locationSize*Ht)*st,Mt)}else{if(ot.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,ot.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let ct=0;ct<G.locationSize;ct++)v(G.location+ct,Tt/G.locationSize,Y,mt,Tt*st,Tt/G.locationSize*ct*st,Mt)}}else if(H!==void 0){let mt=H[nt];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(G.location,mt);break;case 3:s.vertexAttrib3fv(G.location,mt);break;case 4:s.vertexAttrib4fv(G.location,mt);break;default:s.vertexAttrib1fv(G.location,mt)}}}}y()}function R(){P();for(let M in n){let I=n[M];for(let F in I){let N=I[F];for(let B in N)c(N[B].object),delete N[B];delete I[F]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let F in I){let N=I[F];for(let B in N)c(N[B].object),delete N[B];delete I[F]}delete n[M.id]}function T(M){for(let I in n){let F=n[I];if(F[M.id]===void 0)continue;let N=F[M.id];for(let B in N)c(N[B].object),delete N[B];delete F[M.id]}}function P(){w(),o=!0,r!==i&&(r=i,h(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function R_(s,t,e){let n;function i(h){n=h}function r(h,c){s.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,u){u!==0&&(s.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<h.length;p++)o(h[p],c[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=c[_]*d[_];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function C_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Sn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==jn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Zn&&!P)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function P_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Mn,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?c(null):h();else{let y=r?0:n,v=y*4,x=m.clippingState||null;l.value=x,x=c(p,d,v,f);for(let R=0;R!==v;++R)x[R]=e[R];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function I_(s){let t=new WeakMap;function e(o,a){return a===Ir?o.mapping=ks:a===ic&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ir||a===ic)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Nc(l.height);return h.fromEquirectangularTexture(s,o),t.set(o,h),o.addEventListener("dispose",i),e(h.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bs=class extends da{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,ed=[.125,.215,.35,.446,.526,.582],Bi=20,Ul=new Bs,nd=new Et,Nl=null,Ol=0,Fl=0,Bl=!1,Oi=(1+Math.sqrt(5))/2,Ms=1/Oi,id=[new C(-Oi,Ms,0),new C(Oi,Ms,0),new C(-Ms,0,Oi),new C(Ms,0,Oi),new C(0,Oi,-Ms),new C(0,Oi,Ms),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Ol,Fl),this._renderer.xr.enabled=Bl,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:on,format:Sn,colorSpace:Js,depthBuffer:!1},i=sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(r)),this._blurMaterial=k_(r,t,e)}return i}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Ul)}_sceneToCubeUV(t,e,n,i){let a=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(nd),c.toneMapping=_i,c.autoClear=!1;let f=new fn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),p=new jt(new Ke,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(nd),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let v=this._cubeSize;$o(i,y*v,m>2?v:0,v,v),c.setRenderTarget(i),_&&c.render(p,a),c.render(t,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ks||t.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$o(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ul)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=id[(i-r-1)%id.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new jt(this._lodPlanes[i],h),d=h.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),_=r/p,g=isFinite(r)?1+Math.floor(c*_):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let m=[],y=0;for(let T=0;T<Bi;++T){let P=T/_,w=Math.exp(-P*P/2);m.push(w),T===0?y+=w:T<g&&(y+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let x=this._sizeLods[i],R=3*x*(i>v-Ss?i-v+Ss:0),E=4*(this._cubeSize-x);$o(e,R,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Ul)}};function L_(s){let t=[],e=[],n=[],i=s,r=s-Ss+1+ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ss?l=ed[o-s+Ss-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*f),v=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,P=E>2?0:-1,w=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(w,_*p*E),v.set(d,g*p*E);let M=[E,E,E,E,E,E];x.set(M,m*p*E)}let R=new ie;R.setAttribute("position",new Ae(y,_)),R.setAttribute("uv",new Ae(v,g)),R.setAttribute("faceIndex",new Ae(x,m)),t.push(R),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sd(s,t,e){let n=new Fe(s,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function k_(s,t,e){let n=new Float32Array(Bi),i=new C(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function rd(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function od(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function D_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ir||l===ic,c=l===ks||l===Ds;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pa(s)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&i(f)?(e===null&&(e=new pa(s)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function U_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function N_(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let _=f[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],s.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let v=0,x=y.length;v<x;v+=3){let R=y[v+0],E=y[v+1],T=y[v+2];d.push(R,E,E,T,T,R)}}else if(p!==void 0){let y=p.array;_=p.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let R=v+0,E=v+1,T=v+2;d.push(R,E,E,T,T,R)}}else return;let g=new(rf(d)?ua:ha)(d,1);g.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function O_(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function h(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function c(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*_[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function F_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function B_(s,t,e){let n=new WeakMap,i=new re;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*R*4*u),T=new ca(E,x,R,u);T.type=Zn,T.needsUpdate=!0;let P=v*4;for(let M=0;M<u;M++){let I=g[M],F=m[M],N=y[M],B=x*R*4*M;for(let K=0;K<I.count;K++){let H=K*P;f===!0&&(i.fromBufferAttribute(I,K),E[B+H+0]=i.x,E[B+H+1]=i.y,E[B+H+2]=i.z,E[B+H+3]=0),p===!0&&(i.fromBufferAttribute(F,K),E[B+H+4]=i.x,E[B+H+5]=i.y,E[B+H+6]=i.z,E[B+H+7]=0),_===!0&&(i.fromBufferAttribute(N,K),E[B+H+8]=i.x,E[B+H+9]=i.y,E[B+H+10]=i.z,E[B+H+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new Q(x,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function z_(s,t,e,n){let i=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return u}function o(){i=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ma=class extends rn{constructor(t,e,n,i,r,o,a,l,h,c=As){if(c!==As&&c!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===As&&(n=Vi),n===void 0&&c===Os&&(n=Ns),super(null,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cf=new rn,ad=new ma(1,1),hf=new ca,uf=new Dc,df=new fa,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),dd=new Float32Array(4);function js(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ld[i];if(r===void 0&&(r=new Float32Array(i),ld[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Da(s,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function V_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function H_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function G_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function W_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Le(e,n))return;dd.set(n),s.uniformMatrix2fv(this.addr,!1,dd),ke(e,n)}}function X_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Le(e,n))return;ud.set(n),s.uniformMatrix3fv(this.addr,!1,ud),ke(e,n)}}function q_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Le(e,n))return;hd.set(n),s.uniformMatrix4fv(this.addr,!1,hd),ke(e,n)}}function Y_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Z_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function K_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function J_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function j_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Q_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function nx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ad.compareFunction=nf,r=ad):r=cf,e.setTexture2D(t||r,i)}function ix(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uf,i)}function sx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||df,i)}function rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hf,i)}function ox(s){switch(s){case 5126:return $_;case 35664:return V_;case 35665:return H_;case 35666:return G_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return K_;case 35669:case 35673:return J_;case 5125:return j_;case 36294:return Q_;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(s,t){s.uniform1fv(this.addr,t)}function lx(s,t){let e=js(t,this.size,2);s.uniform2fv(this.addr,e)}function cx(s,t){let e=js(t,this.size,3);s.uniform3fv(this.addr,e)}function hx(s,t){let e=js(t,this.size,4);s.uniform4fv(this.addr,e)}function ux(s,t){let e=js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dx(s,t){let e=js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fx(s,t){let e=js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function px(s,t){s.uniform1iv(this.addr,t)}function mx(s,t){s.uniform2iv(this.addr,t)}function gx(s,t){s.uniform3iv(this.addr,t)}function _x(s,t){s.uniform4iv(this.addr,t)}function xx(s,t){s.uniform1uiv(this.addr,t)}function yx(s,t){s.uniform2uiv(this.addr,t)}function vx(s,t){s.uniform3uiv(this.addr,t)}function bx(s,t){s.uniform4uiv(this.addr,t)}function Mx(s,t,e){let n=this.cache,i=t.length,r=Da(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||cf,r[o])}function wx(s,t,e){let n=this.cache,i=t.length,r=Da(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||uf,r[o])}function Sx(s,t,e){let n=this.cache,i=t.length,r=Da(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||df,r[o])}function Ex(s,t,e){let n=this.cache,i=t.length,r=Da(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||hf,r[o])}function Tx(s){switch(s){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ox(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function fd(s,t){s.seq.push(t),s.map[t.id]=t}function Ax(s,t,e){let n=s.name,i=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),o=zl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){fd(e,h===void 0?new Oc(a,s,t):new Fc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Bc(a),fd(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ax(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function pd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Rx=37297,Cx=0;function Px(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var md=new Nt;function Ix(s){Wt._getMatrix(md,Wt.workingColorSpace,s);let t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case ka:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Px(s.getShaderSource(t),o)}else return i}function Lx(s,t){let e=Ix(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kx(s,t){let e;switch(t){case xh:e="Linear";break;case yh:e="Reinhard";break;case vh:e="Cineon";break;case ji:e="ACESFilmic";break;case bh:e="AgX";break;case Mh:e="Neutral";break;case Kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new C;function Dx(){Wt.getLuminanceCoefficients(Vo);let s=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Nx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Er(s){return s!==""}function _d(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(s){return s.replace(Fx,zx)}var Bx=new Map;function zx(s,t){let e=$t[t];if(e===void 0){let n=Bx.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(s){return s.replace($x,Vx)}function Vx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Gx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case Ds:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Xx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hd:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function qx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Yx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hx(e),h=Gx(e),c=Wx(e),u=Xx(e),d=qx(e),f=Ux(e),p=Nx(r),_=i.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Er).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(g=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?$t.tonemapping_pars_fragment:"",e.toneMapping!==_i?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=zc(o),o=_d(o,e),o=xd(o,e),a=zc(a),a=_d(a,e),a=xd(a,e),o=yd(o),a=yd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+o,x=y+m+a,R=pd(i,i.VERTEX_SHADER,v),E=pd(i,i.FRAGMENT_SHADER,x);i.attachShader(_,R),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(I){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(E).trim(),K=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,E);else{let nt=gd(i,R,"vertex"),G=gd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+nt+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||B==="")&&(H=!1);H&&(I.diagnostics={runnable:K,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:B,prefix:m}})}i.deleteShader(R),i.deleteShader(E),P=new Ps(i,_),w=Ox(i,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Rx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var Zx=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vc(t),e.set(t,n)),n}},Vc=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Kx(s,t,e,n,i,r,o){let a=new Dr,l=new $c,h=new Set,c=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,M,I,F,N){let B=F.fog,K=N.geometry,H=w.isMeshStandardMaterial?F.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),G=nt&&nt.mapping===La?nt.image.height:null,ot=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tt=mt!==void 0?mt.length:0,Vt=0;K.morphAttributes.position!==void 0&&(Vt=1),K.morphAttributes.normal!==void 0&&(Vt=2),K.morphAttributes.color!==void 0&&(Vt=3);let ae,Y,st,Mt;if(ot){let ne=kn[ot];ae=ne.vertexShader,Y=ne.fragmentShader}else ae=w.vertexShader,Y=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),Mt=l.getFragmentShaderID(w);let ct=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),kt=N.isInstancedMesh===!0,Ht=N.isBatchedMesh===!0,ge=!!w.map,Zt=!!w.matcap,we=!!nt,U=!!w.aoMap,ln=!!w.lightMap,Xt=!!w.bumpMap,qt=!!w.normalMap,Rt=!!w.displacementMap,he=!!w.emissiveMap,At=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,O=w.clearcoat>0,J=w.dispersion>0,tt=w.iridescence>0,q=w.sheen>0,wt=w.transmission>0,ht=b&&!!w.anisotropyMap,gt=O&&!!w.clearcoatMap,Kt=O&&!!w.clearcoatNormalMap,et=O&&!!w.clearcoatRoughnessMap,_t=tt&&!!w.iridescenceMap,Ct=tt&&!!w.iridescenceThicknessMap,It=q&&!!w.sheenColorMap,xt=q&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Bt=!!w.specularColorMap,le=!!w.specularIntensityMap,L=wt&&!!w.transmissionMap,lt=wt&&!!w.thicknessMap,W=!!w.gradientMap,j=!!w.alphaMap,ft=w.alphaTest>0,ut=!!w.alphaHash,Dt=!!w.extensions,ve=_i;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ve=s.toneMapping);let ze={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:ae,fragmentShader:Y,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&N._colorsTexture!==null,instancing:kt,instancingColor:kt&&N.instanceColor!==null,instancingMorph:kt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Js,alphaToCoverage:!!w.alphaToCoverage,map:ge,matcap:Zt,envMap:we,envMapMode:we&&nt.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:ln,bumpMap:Xt,normalMap:qt,displacementMap:d&&Rt,emissiveMap:he,normalMapObjectSpace:qt&&w.normalMapType===tm,normalMapTangentSpace:qt&&w.normalMapType===ef,metalnessMap:At,roughnessMap:A,anisotropy:b,anisotropyMap:ht,clearcoat:O,clearcoatMap:gt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:et,dispersion:J,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:q,sheenColorMap:It,sheenRoughnessMap:xt,specularMap:Yt,specularColorMap:Bt,specularIntensityMap:le,transmission:wt,transmissionMap:L,thicknessMap:lt,gradientMap:W,opaque:w.transparent===!1&&w.blending===Ts&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:ut,combine:w.combine,mapUv:ge&&_(w.map.channel),aoMapUv:U&&_(w.aoMap.channel),lightMapUv:ln&&_(w.lightMap.channel),bumpMapUv:Xt&&_(w.bumpMap.channel),normalMapUv:qt&&_(w.normalMap.channel),displacementMapUv:Rt&&_(w.displacementMap.channel),emissiveMapUv:he&&_(w.emissiveMap.channel),metalnessMapUv:At&&_(w.metalnessMap.channel),roughnessMapUv:A&&_(w.roughnessMap.channel),anisotropyMapUv:ht&&_(w.anisotropyMap.channel),clearcoatMapUv:gt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(w.sheenRoughnessMap.channel),specularMapUv:Yt&&_(w.specularMap.channel),specularColorMapUv:Bt&&_(w.specularColorMap.channel),specularIntensityMapUv:le&&_(w.specularIntensityMap.channel),transmissionMapUv:L&&_(w.transmissionMap.channel),thicknessMapUv:lt&&_(w.thicknessMap.channel),alphaMapUv:j&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(qt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!K.attributes.uv&&(ge||j),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:N.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:ge&&w.map.isVideoTexture===!0&&Wt.getTransfer(w.map.colorSpace)===ee,decodeVideoTextureEmissive:he&&w.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(w.emissiveMap.colorSpace)===ee,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wn,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ze.vertexUv1s=h.has(1),ze.vertexUv2s=h.has(2),ze.vertexUv3s=h.has(3),h.clear(),ze}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let M=p[w.type],I;if(M){let F=kn[M];I=vi.clone(F.uniforms)}else I=w.uniforms;return I}function R(w,M){let I;for(let F=0,N=c.length;F<N;F++){let B=c[F];if(B.cacheKey===M){I=B,++I.usedTimes;break}}return I===void 0&&(I=new Yx(s,M,w,r),c.push(I)),I}function E(w){if(--w.usedTimes===0){let M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function T(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:P}}function Jx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function jx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function bd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Md(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,_,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function h(u,d){e.length>1&&e.sort(u||jx),n.length>1&&n.sort(d||bd),i.length>1&&i.sort(d||bd)}function c(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:c,sort:h}}function Qx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Md,s.set(n,[o])):i>=r.length?(o=new Md,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ty(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Et};break;case"SpotLight":e={position:new C,direction:new C,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function ey(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ny=0;function iy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function sy(s){let t=new ty,e=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let i=new C,r=new Gt,o=new Gt;function a(h){let c=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,y=0,v=0,x=0,R=0,E=0,T=0;h.sort(iy);for(let w=0,M=h.length;w<M;w++){let I=h[w],F=I.color,N=I.intensity,B=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=F.r*N,u+=F.g*N,d+=F.b*N;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],N);T++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,G=e.get(I);G.shadowIntensity=nt.intensity,G.shadowBias=nt.bias,G.shadowNormalBias=nt.normalBias,G.shadowRadius=nt.radius,G.shadowMapSize=nt.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(F).multiplyScalar(N),H.distance=B,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let nt=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,nt.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=nt.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=nt.intensity,G.shadowBias=nt.bias,G.shadowNormalBias=nt.normalBias,G.shadowRadius=nt.radius,G.shadowMapSize=nt.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=K,x++}_++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(F).multiplyScalar(N),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=H,g++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let nt=I.shadow,G=e.get(I);G.shadowIntensity=nt.intensity,G.shadowBias=nt.bias,G.shadowNormalBias=nt.normalBias,G.shadowRadius=nt.radius,G.shadowMapSize=nt.mapSize,G.shadowCameraNear=nt.camera.near,G.shadowCameraFar=nt.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=I.shadow.matrix,v++}n.point[p]=H,p++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(N),H.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[m]=H,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=f,P.pointLength=p,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=T,n.version=ny++)}function l(h,c){let u=0,d=0,f=0,p=0,_=0,g=c.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){let v=h[m];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function wd(s){let t=new sy(s),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ry(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new wd(s),t.set(i,[a])):r>=o.length?(a=new wd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hc=class extends ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ly(s,t,e){let n=new Ur,i=new Q,r=new Q,o=new re,a=new Hc({depthPacking:Qp}),l=new Gc,h={},c=e.maxTextureSize,u={[xi]:Ze,[Ze]:xi,[wn]:wn},d=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vd;let m=this.type;this.render=function(E,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Un),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==Yn&&this.type===Yn,B=m===Yn&&this.type!==Yn;for(let K=0,H=E.length;K<H;K++){let nt=E[K],G=nt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ot=G.getFrameExtents();if(i.multiply(ot),r.copy(G.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/ot.x),i.x=r.x*ot.x,G.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/ot.y),i.y=r.y*ot.y,G.mapSize.y=r.y)),G.map===null||N===!0||B===!0){let Tt=this.type!==Yn?{minFilter:En,magFilter:En}:{};G.map!==null&&G.map.dispose(),G.map=new Fe(i.x,i.y,Tt),G.map.texture.name=nt.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let mt=G.getViewportCount();for(let Tt=0;Tt<mt;Tt++){let Vt=G.getViewport(Tt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),F.viewport(o),G.updateMatrices(nt,Tt),n=G.getFrustum(),x(T,P,G.camera,nt,this.type)}G.isPointLightShadow!==!0&&this.type===Yn&&y(G,P),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,M,I)};function y(E,T){let P=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Fe(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,P,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,P,f,_,null)}function v(E,T,P,w){let M=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=M.uuid,N=T.uuid,B=h[F];B===void 0&&(B={},h[F]=B);let K=B[N];K===void 0&&(K=M.clone(),B[N]=K,T.addEventListener("dispose",R)),M=K}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Yn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=P}return M}function x(E,T,P,w,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let N=t.update(E),B=E.material;if(Array.isArray(B)){let K=N.groups;for(let H=0,nt=K.length;H<nt;H++){let G=K[H],ot=B[G.materialIndex];if(ot&&ot.visible){let mt=v(E,ot,w,M);E.onBeforeShadow(s,E,T,P,N,mt,G),s.renderBufferDirect(P,null,N,mt,E,G),E.onAfterShadow(s,E,T,P,N,mt,G)}}}else if(B.visible){let K=v(E,B,w,M);E.onBeforeShadow(s,E,T,P,N,K,null),s.renderBufferDirect(P,null,N,K,E,null),E.onAfterShadow(s,E,T,P,N,K,null)}}let F=E.children;for(let N=0,B=F.length;N<B;N++)x(F[N],T,P,w,M)}function R(E){E.target.removeEventListener("dispose",R);for(let P in h){let w=h[P],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var cy={[Kl]:Jl,[jl]:ec,[Ql]:nc,[Ls]:tc,[Jl]:Kl,[ec]:jl,[nc]:Ql,[tc]:Ls};function hy(s,t){function e(){let L=!1,lt=new re,W=null,j=new re(0,0,0,0);return{setMask:function(ft){W!==ft&&!L&&(s.colorMask(ft,ft,ft,ft),W=ft)},setLocked:function(ft){L=ft},setClear:function(ft,ut,Dt,ve,ze){ze===!0&&(ft*=ve,ut*=ve,Dt*=ve),lt.set(ft,ut,Dt,ve),j.equals(lt)===!1&&(s.clearColor(ft,ut,Dt,ve),j.copy(lt))},reset:function(){L=!1,W=null,j.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,W=null,j=null,ft=null;return{setReversed:function(ut){if(lt!==ut){let Dt=t.get("EXT_clip_control");lt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let ve=ft;ft=null,this.setClear(ve)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ct(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(ut){W!==ut&&!L&&(s.depthMask(ut),W=ut)},setFunc:function(ut){if(lt&&(ut=cy[ut]),j!==ut){switch(ut){case Kl:s.depthFunc(s.NEVER);break;case Jl:s.depthFunc(s.ALWAYS);break;case jl:s.depthFunc(s.LESS);break;case Ls:s.depthFunc(s.LEQUAL);break;case Ql:s.depthFunc(s.EQUAL);break;case tc:s.depthFunc(s.GEQUAL);break;case ec:s.depthFunc(s.GREATER);break;case nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ut}},setLocked:function(ut){L=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),s.clearDepth(ut),ft=ut)},reset:function(){L=!1,W=null,j=null,ft=null,lt=!1}}}function i(){let L=!1,lt=null,W=null,j=null,ft=null,ut=null,Dt=null,ve=null,ze=null;return{setTest:function(ne){L||(ne?ct(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(ne){lt!==ne&&!L&&(s.stencilMask(ne),lt=ne)},setFunc:function(ne,_n,zn){(W!==ne||j!==_n||ft!==zn)&&(s.stencilFunc(ne,_n,zn),W=ne,j=_n,ft=zn)},setOp:function(ne,_n,zn){(ut!==ne||Dt!==_n||ve!==zn)&&(s.stencilOp(ne,_n,zn),ut=ne,Dt=_n,ve=zn)},setLocked:function(ne){L=ne},setClear:function(ne){ze!==ne&&(s.clearStencil(ne),ze=ne)},reset:function(){L=!1,lt=null,W=null,j=null,ft=null,ut=null,Dt=null,ve=null,ze=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,v=null,x=null,R=null,E=null,T=new Et(0,0,0),P=0,w=!1,M=null,I=null,F=null,N=null,B=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,nt=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=nt>=1):G.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=nt>=2);let ot=null,mt={},Tt=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),ae=new re().fromArray(Tt),Y=new re().fromArray(Vt);function st(L,lt,W,j){let ft=new Uint8Array(4),ut=s.createTexture();s.bindTexture(L,ut),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<W;Dt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(lt+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return ut}let Mt={};Mt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(Ls),Xt(!1),qt(Eu),ct(s.CULL_FACE),U(Un);function ct(L){c[L]!==!0&&(s.enable(L),c[L]=!0)}function Pt(L){c[L]!==!1&&(s.disable(L),c[L]=!1)}function kt(L,lt){return u[L]!==lt?(s.bindFramebuffer(L,lt),u[L]=lt,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ht(L,lt){let W=f,j=!1;if(L){W=d.get(lt),W===void 0&&(W=[],d.set(lt,W));let ft=L.textures;if(W.length!==ft.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Dt=ft.length;ut<Dt;ut++)W[ut]=s.COLOR_ATTACHMENT0+ut;W.length=ft.length,j=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,j=!0);j&&s.drawBuffers(W)}function ge(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let Zt={[Fi]:s.FUNC_ADD,[Ip]:s.FUNC_SUBTRACT,[Lp]:s.FUNC_REVERSE_SUBTRACT};Zt[kp]=s.MIN,Zt[Dp]=s.MAX;let we={[Up]:s.ZERO,[Np]:s.ONE,[Op]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[Hp]:s.SRC_ALPHA_SATURATE,[$p]:s.DST_COLOR,[Bp]:s.DST_ALPHA,[Fp]:s.ONE_MINUS_SRC_COLOR,[Zl]:s.ONE_MINUS_SRC_ALPHA,[Vp]:s.ONE_MINUS_DST_COLOR,[zp]:s.ONE_MINUS_DST_ALPHA,[Gp]:s.CONSTANT_COLOR,[Wp]:s.ONE_MINUS_CONSTANT_COLOR,[Xp]:s.CONSTANT_ALPHA,[qp]:s.ONE_MINUS_CONSTANT_ALPHA};function U(L,lt,W,j,ft,ut,Dt,ve,ze,ne){if(L===Un){_===!0&&(Pt(s.BLEND),_=!1);return}if(_===!1&&(ct(s.BLEND),_=!0),L!==Pp){if(L!==g||ne!==w){if((m!==Fi||x!==Fi)&&(s.blendEquation(s.FUNC_ADD),m=Fi,x=Fi),ne)switch(L){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Is:s.blendFunc(s.ONE,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Is:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,v=null,R=null,E=null,T.set(0,0,0),P=0,g=L,w=ne}return}ft=ft||lt,ut=ut||W,Dt=Dt||j,(lt!==m||ft!==x)&&(s.blendEquationSeparate(Zt[lt],Zt[ft]),m=lt,x=ft),(W!==y||j!==v||ut!==R||Dt!==E)&&(s.blendFuncSeparate(we[W],we[j],we[ut],we[Dt]),y=W,v=j,R=ut,E=Dt),(ve.equals(T)===!1||ze!==P)&&(s.blendColor(ve.r,ve.g,ve.b,ze),T.copy(ve),P=ze),g=L,w=!1}function ln(L,lt){L.side===wn?Pt(s.CULL_FACE):ct(s.CULL_FACE);let W=L.side===Ze;lt&&(W=!W),Xt(W),L.blending===Ts&&L.transparent===!1?U(Un):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let j=L.stencilWrite;a.setTest(j),j&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),he(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function qt(L){L!==Ap?(ct(s.CULL_FACE),L!==I&&(L===Eu?s.cullFace(s.BACK):L===Rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),I=L}function Rt(L){L!==F&&(H&&s.lineWidth(L),F=L)}function he(L,lt,W){L?(ct(s.POLYGON_OFFSET_FILL),(N!==lt||B!==W)&&(s.polygonOffset(lt,W),N=lt,B=W)):Pt(s.POLYGON_OFFSET_FILL)}function At(L){L?ct(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function A(L){L===void 0&&(L=s.TEXTURE0+K-1),ot!==L&&(s.activeTexture(L),ot=L)}function b(L,lt,W){W===void 0&&(ot===null?W=s.TEXTURE0+K-1:W=ot);let j=mt[W];j===void 0&&(j={type:void 0,texture:void 0},mt[W]=j),(j.type!==L||j.texture!==lt)&&(ot!==W&&(s.activeTexture(W),ot=W),s.bindTexture(L,lt||Mt[L]),j.type=L,j.texture=lt)}function O(){let L=mt[ot];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(L){ae.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function xt(L){Y.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Yt(L,lt){let W=h.get(lt);W===void 0&&(W=new WeakMap,h.set(lt,W));let j=W.get(L);j===void 0&&(j=s.getUniformBlockIndex(lt,L.name),W.set(L,j))}function Bt(L,lt){let j=h.get(lt).get(L);l.get(lt)!==j&&(s.uniformBlockBinding(lt,j,L.__bindingPointIndex),l.set(lt,j))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},ot=null,mt={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,y=null,v=null,x=null,R=null,E=null,T=new Et(0,0,0),P=0,w=!1,M=null,I=null,F=null,N=null,B=null,ae.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Pt,bindFramebuffer:kt,drawBuffers:Ht,useProgram:ge,setBlending:U,setMaterial:ln,setFlipSided:Xt,setCullFace:qt,setLineWidth:Rt,setPolygonOffset:he,setScissorTest:At,activeTexture:A,bindTexture:b,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Ct,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:Kt,texStorage3D:et,texSubImage2D:q,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:It,viewport:xt,reset:le}}function Sd(s,t,e,n){let i=uy(n);switch(e){case Yd:return s*t;case Kd:return s*t;case Jd:return s*t*2;case jd:return s*t/i.components*i.byteLength;case Th:return s*t/i.components*i.byteLength;case Qd:return s*t*2/i.components*i.byteLength;case Ah:return s*t*2/i.components*i.byteLength;case Zd:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case Rh:return s*t*4/i.components*i.byteLength;case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(s,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(s,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sa:case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tf:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Cc:case Pc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uy(s){switch(s){case jn:case Wd:return{byteLength:1,components:1};case Lr:case Xd:case on:return{byteLength:2,components:1};case Sh:case Eh:return{byteLength:2,components:4};case Vi:case wh:case Zn:return{byteLength:4,components:1};case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function dy(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Q,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return f?new OffscreenCanvas(A,b):aa("canvas")}function _(A,b,O){let J=1,tt=At(A);if((tt.width>O||tt.height>O)&&(J=O/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(J*tt.width),wt=Math.floor(J*tt.height);u===void 0&&(u=p(q,wt));let ht=b?p(q,wt):u;return ht.width=q,ht.height=wt,ht.getContext("2d").drawImage(A,0,0,q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+wt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){s.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,b,O,J,tt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8)),b===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),b===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8)),b===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),b===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),b===s.RGBA){let wt=tt?ka:Wt.getTransfer(J);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=wt===ee?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(A,b){let O;return A?b===null||b===Vi||b===Ns?O=s.DEPTH24_STENCIL8:b===Zn?O=s.DEPTH32F_STENCIL8:b===Lr&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vi||b===Ns?O=s.DEPTH_COMPONENT24:b===Zn?O=s.DEPTH_COMPONENT32F:b===Lr&&(O=s.DEPTH_COMPONENT16),O}function R(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==En&&A.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){let b=A.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&c.delete(b)}function T(A){let b=A.target;b.removeEventListener("dispose",T),M(b)}function P(A){let b=n.get(A);if(b.__webglInit===void 0)return;let O=A.source,J=d.get(O);if(J){let tt=J[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(A),Object.keys(J).length===0&&d.delete(O)}n.remove(A)}function w(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let O=A.source,J=d.get(O);delete J[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let tt=0;tt<b.__webglFramebuffer[J].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[J][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=A.textures;for(let J=0,tt=O.length;J<tt;J++){let q=n.get(O[J]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[J])}n.remove(A)}let I=0;function F(){I=0}function N(){let A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function B(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function K(A,b){let O=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,A,b);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+b)}function H(A,b){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+b)}function nt(A,b){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Y(O,A,b);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+b)}function G(A,b){let O=n.get(A);if(A.version>0&&O.__version!==A.version){st(O,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+b)}let ot={[Us]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[sc]:s.MIRRORED_REPEAT},mt={[En]:s.NEAREST,[Jp]:s.NEAREST_MIPMAP_NEAREST,[Mo]:s.NEAREST_MIPMAP_LINEAR,[Dn]:s.LINEAR,[fl]:s.LINEAR_MIPMAP_NEAREST,[$i]:s.LINEAR_MIPMAP_LINEAR},Tt={[em]:s.NEVER,[am]:s.ALWAYS,[nm]:s.LESS,[nf]:s.LEQUAL,[im]:s.EQUAL,[om]:s.GEQUAL,[sm]:s.GREATER,[rm]:s.NOTEQUAL};function Vt(A,b){if(b.type===Zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Dn||b.magFilter===fl||b.magFilter===Mo||b.magFilter===$i||b.minFilter===Dn||b.minFilter===fl||b.minFilter===Mo||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ot[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ot[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ot[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,mt[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,mt[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Mo&&b.minFilter!==$i||b.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ae(A,b){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,tt=d.get(J);tt===void 0&&(tt={},d.set(J,tt));let q=B(b);if(q!==A.__cacheKey){tt[q]===void 0&&(tt[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),tt[q].usedTimes++;let wt=tt[A.__cacheKey];wt!==void 0&&(tt[A.__cacheKey].usedTimes--,wt.usedTimes===0&&w(b)),A.__cacheKey=q,A.__webglTexture=tt[q].texture}return O}function Y(A,b,O){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);let tt=ae(A,b),q=b.source;e.bindTexture(J,A.__webglTexture,s.TEXTURE0+O);let wt=n.get(q);if(q.version!==wt.__version||tt===!0){e.activeTexture(s.TEXTURE0+O);let ht=Wt.getPrimaries(Wt.workingColorSpace),gt=b.colorSpace===mi?null:Wt.getPrimaries(b.colorSpace),Kt=b.colorSpace===mi||ht===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let et=_(b.image,!1,i.maxTextureSize);et=he(b,et);let _t=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),It=v(b.internalFormat,_t,Ct,b.colorSpace,b.isVideoTexture);Vt(J,b);let xt,Yt=b.mipmaps,Bt=b.isVideoTexture!==!0,le=wt.__version===void 0||tt===!0,L=q.dataReady,lt=R(b,et);if(b.isDepthTexture)It=x(b.format===Os,b.type),le&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,It,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,It,et.width,et.height,0,_t,Ct,null));else if(b.isDataTexture)if(Yt.length>0){Bt&&le&&e.texStorage2D(s.TEXTURE_2D,lt,It,Yt[0].width,Yt[0].height);for(let W=0,j=Yt.length;W<j;W++)xt=Yt[W],Bt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(s.TEXTURE_2D,W,It,xt.width,xt.height,0,_t,Ct,xt.data);b.generateMipmaps=!1}else Bt?(le&&e.texStorage2D(s.TEXTURE_2D,lt,It,et.width,et.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,_t,Ct,et.data)):e.texImage2D(s.TEXTURE_2D,0,It,et.width,et.height,0,_t,Ct,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,It,Yt[0].width,Yt[0].height,et.depth);for(let W=0,j=Yt.length;W<j;W++)if(xt=Yt[W],b.format!==Sn)if(_t!==null)if(Bt){if(L)if(b.layerUpdates.size>0){let ft=Sd(xt.width,xt.height,b.format,b.type);for(let ut of b.layerUpdates){let Dt=xt.data.subarray(ut*ft/xt.data.BYTES_PER_ELEMENT,(ut+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ut,xt.width,xt.height,1,_t,Dt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,xt.width,xt.height,et.depth,_t,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,It,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,xt.width,xt.height,et.depth,_t,Ct,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,It,xt.width,xt.height,et.depth,0,_t,Ct,xt.data)}else{Bt&&le&&e.texStorage2D(s.TEXTURE_2D,lt,It,Yt[0].width,Yt[0].height);for(let W=0,j=Yt.length;W<j;W++)xt=Yt[W],b.format!==Sn?_t!==null?Bt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,It,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(s.TEXTURE_2D,W,It,xt.width,xt.height,0,_t,Ct,xt.data)}else if(b.isDataArrayTexture)if(Bt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,It,et.width,et.height,et.depth),L)if(b.layerUpdates.size>0){let W=Sd(et.width,et.height,b.format,b.type);for(let j of b.layerUpdates){let ft=et.data.subarray(j*W/et.data.BYTES_PER_ELEMENT,(j+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,_t,Ct,ft)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Ct,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,It,et.width,et.height,et.depth,0,_t,Ct,et.data);else if(b.isData3DTexture)Bt?(le&&e.texStorage3D(s.TEXTURE_3D,lt,It,et.width,et.height,et.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Ct,et.data)):e.texImage3D(s.TEXTURE_3D,0,It,et.width,et.height,et.depth,0,_t,Ct,et.data);else if(b.isFramebufferTexture){if(le)if(Bt)e.texStorage2D(s.TEXTURE_2D,lt,It,et.width,et.height);else{let W=et.width,j=et.height;for(let ft=0;ft<lt;ft++)e.texImage2D(s.TEXTURE_2D,ft,It,W,j,0,_t,Ct,null),W>>=1,j>>=1}}else if(Yt.length>0){if(Bt&&le){let W=At(Yt[0]);e.texStorage2D(s.TEXTURE_2D,lt,It,W.width,W.height)}for(let W=0,j=Yt.length;W<j;W++)xt=Yt[W],Bt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t,Ct,xt):e.texImage2D(s.TEXTURE_2D,W,It,_t,Ct,xt);b.generateMipmaps=!1}else if(Bt){if(le){let W=At(et);e.texStorage2D(s.TEXTURE_2D,lt,It,W.width,W.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Ct,et)}else e.texImage2D(s.TEXTURE_2D,0,It,_t,Ct,et);g(b)&&m(J),wt.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function st(A,b,O){if(b.image.length!==6)return;let J=ae(A,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);let q=n.get(tt);if(tt.version!==q.__version||J===!0){e.activeTexture(s.TEXTURE0+O);let wt=Wt.getPrimaries(Wt.workingColorSpace),ht=b.colorSpace===mi?null:Wt.getPrimaries(b.colorSpace),gt=b.colorSpace===mi||wt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let j=0;j<6;j++)!Kt&&!et?_t[j]=_(b.image[j],!0,i.maxCubemapSize):_t[j]=et?b.image[j].image:b.image[j],_t[j]=he(b,_t[j]);let Ct=_t[0],It=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Yt=v(b.internalFormat,It,xt,b.colorSpace),Bt=b.isVideoTexture!==!0,le=q.__version===void 0||J===!0,L=tt.dataReady,lt=R(b,Ct);Vt(s.TEXTURE_CUBE_MAP,b);let W;if(Kt){Bt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Yt,Ct.width,Ct.height);for(let j=0;j<6;j++){W=_t[j].mipmaps;for(let ft=0;ft<W.length;ft++){let ut=W[ft];b.format!==Sn?It!==null?Bt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ut.width,ut.height,It,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ut.width,ut.height,It,xt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Yt,ut.width,ut.height,0,It,xt,ut.data)}}}else{if(W=b.mipmaps,Bt&&le){W.length>0&&lt++;let j=At(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Yt,j.width,j.height)}for(let j=0;j<6;j++)if(et){Bt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_t[j].width,_t[j].height,It,xt,_t[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,_t[j].width,_t[j].height,0,It,xt,_t[j].data);for(let ft=0;ft<W.length;ft++){let Dt=W[ft].image[j].image;Bt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Dt.width,Dt.height,It,xt,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Yt,Dt.width,Dt.height,0,It,xt,Dt.data)}}else{Bt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,It,xt,_t[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,It,xt,_t[j]);for(let ft=0;ft<W.length;ft++){let ut=W[ft];Bt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,It,xt,ut.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Yt,It,xt,ut.image[j])}}}g(b)&&m(s.TEXTURE_CUBE_MAP),q.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Mt(A,b,O,J,tt,q){let wt=r.convert(O.format,O.colorSpace),ht=r.convert(O.type),gt=v(O.internalFormat,wt,ht,O.colorSpace),Kt=n.get(b),et=n.get(O);if(et.__renderTarget=b,!Kt.__hasExternalTextures){let _t=Math.max(1,b.width>>q),Ct=Math.max(1,b.height>>q);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,gt,_t,Ct,b.depth,0,wt,ht,null):e.texImage2D(tt,q,gt,_t,Ct,0,wt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),qt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,tt,et.__webglTexture,0,Xt(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,tt,et.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(A,b,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let J=b.depthTexture,tt=J&&J.isDepthTexture?J.type:null,q=x(b.stencilBuffer,tt),wt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Xt(b);qt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,q,b.width,b.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,q,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,A)}else{let J=b.textures;for(let tt=0;tt<J.length;tt++){let q=J[tt],wt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),gt=v(q.internalFormat,wt,ht,q.colorSpace),Kt=Xt(b);O&&qt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,gt,b.width,b.height):qt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,gt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,gt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let tt=J.__webglTexture,q=Xt(b);if(b.depthTexture.format===As)qt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Os)qt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(A){let b=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,A)}else if(O){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),ct(b.__webglDepthbuffer[J],A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ct(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(A,b,O){let J=n.get(A);b!==void 0&&Mt(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&kt(A)}function ge(A){let b=A.texture,O=n.get(A),J=n.get(b);A.addEventListener("dispose",T);let tt=A.textures,q=A.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let gt=0;gt<b.mipmaps.length;gt++)O.__webglFramebuffer[ht][gt]=s.createFramebuffer()}else O.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[ht]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(wt)for(let ht=0,gt=tt.length;ht<gt;ht++){let Kt=n.get(tt[ht]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&qt(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){let gt=tt[ht];O.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);let Kt=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),_t=v(gt.internalFormat,Kt,et,gt.colorSpace,A.isXRRenderTarget===!0),Ct=Xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,_t,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Mt(O.__webglFramebuffer[ht][gt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else Mt(O.__webglFramebuffer[ht],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(b)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,gt=tt.length;ht<gt;ht++){let Kt=tt[ht],et=n.get(Kt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Vt(s.TEXTURE_2D,Kt),Mt(O.__webglFramebuffer,A,Kt,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),g(Kt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Vt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Mt(O.__webglFramebuffer[gt],A,b,s.COLOR_ATTACHMENT0,ht,gt);else Mt(O.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,ht,0);g(b)&&m(ht),e.unbindTexture()}A.depthBuffer&&kt(A)}function Zt(A){let b=A.textures;for(let O=0,J=b.length;O<J;O++){let tt=b[O];if(g(tt)){let q=y(A),wt=n.get(tt).__webglTexture;e.bindTexture(q,wt),m(q),e.unbindTexture()}}}let we=[],U=[];function ln(A){if(A.samples>0){if(qt(A)===!1){let b=A.textures,O=A.width,J=A.height,tt=s.COLOR_BUFFER_BIT,q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(A),ht=b.length>1;if(ht)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Kt=n.get(b[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,O,J,0,0,O,J,tt,s.NEAREST),l===!0&&(we.length=0,U.length=0,we.push(s.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(we.push(q),U.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Kt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Xt(A){return Math.min(i.maxSamples,A.samples)}function qt(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(A){let b=o.render.frame;c.get(A)!==b&&(c.set(A,b),A.update())}function he(A,b){let O=A.colorSpace,J=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Js&&O!==mi&&(Wt.getTransfer(O)===ee?(J!==Sn||tt!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function At(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=H,this.setTexture3D=nt,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=qt}function fy(s,t){function e(n,i=mi){let r,o=Wt.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===Sh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return s.BYTE;if(n===Xd)return s.SHORT;if(n===Lr)return s.UNSIGNED_SHORT;if(n===wh)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===on)return s.HALF_FLOAT;if(n===Yd)return s.ALPHA;if(n===Zd)return s.RGB;if(n===Sn)return s.RGBA;if(n===Kd)return s.LUMINANCE;if(n===Jd)return s.LUMINANCE_ALPHA;if(n===As)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===jd)return s.RED;if(n===Th)return s.RED_INTEGER;if(n===Qd)return s.RG;if(n===Ah)return s.RG_INTEGER;if(n===Rh)return s.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===bc||n===Mc||n===wc||n===Sc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tf||n===Rc||n===Cc||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Wc=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ye=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},py={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(h,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(py)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new rn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Qn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,_=new Xc,g=e.getContextAttributes(),m=null,y=null,v=[],x=[],R=new Q,E=null,T=new Oe;T.viewport=new re;let P=new Oe;P.viewport=new re;let w=[T,P],M=new Wc,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=v[Y];return st===void 0&&(st=new Ar,v[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=v[Y];return st===void 0&&(st=new Ar,v[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=v[Y];return st===void 0&&(st=new Ar,v[Y]=st),st.getHandSpace()};function N(Y){let st=x.indexOf(Y.inputSource);if(st===-1)return;let Mt=v[st];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,h||o),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<v.length;Y++){let st=x[Y];st!==null&&(x[Y]=null,v[Y].disconnect(st))}I=null,F=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fe(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Mt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Os:As,Mt=g.stencil?Ns:Vi);let Pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Pt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Fe(d.textureWidth,d.textureHeight,{format:Sn,type:jn,depthTexture:new ma(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Y){for(let st=0;st<Y.removed.length;st++){let Mt=Y.removed[st],ct=x.indexOf(Mt);ct>=0&&(x[ct]=null,v[ct].disconnect(Mt))}for(let st=0;st<Y.added.length;st++){let Mt=Y.added[st],ct=x.indexOf(Mt);if(ct===-1){for(let kt=0;kt<v.length;kt++)if(kt>=x.length){x.push(Mt),ct=kt;break}else if(x[kt]===null){x[kt]=Mt,ct=kt;break}if(ct===-1)break}let Pt=v[ct];Pt&&Pt.connect(Mt)}}let H=new C,nt=new C;function G(Y,st,Mt){H.setFromMatrixPosition(st.matrixWorld),nt.setFromMatrixPosition(Mt.matrixWorld);let ct=H.distanceTo(nt),Pt=st.projectionMatrix.elements,kt=Mt.projectionMatrix.elements,Ht=Pt[14]/(Pt[10]-1),ge=Pt[14]/(Pt[10]+1),Zt=(Pt[9]+1)/Pt[5],we=(Pt[9]-1)/Pt[5],U=(Pt[8]-1)/Pt[0],ln=(kt[8]+1)/kt[0],Xt=Ht*U,qt=Ht*ln,Rt=ct/(-U+ln),he=Rt*-U;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pt[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let At=Ht+Rt,A=ge+Rt,b=Xt-he,O=qt+(ct-he),J=Zt*ge/A*At,tt=we*ge/A*At;Y.projectionMatrix.makePerspective(b,O,J,tt,At,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let st=Y.near,Mt=Y.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),M.near=P.near=T.near=st,M.far=P.far=T.far=Mt,(I!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,F=M.far),T.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;let ct=Y.parent,Pt=M.cameras;ot(M,ct);for(let kt=0;kt<Pt.length;kt++)ot(Pt[kt],ct);Pt.length===2?G(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),mt(Y,M,ct)};function mt(Y,st,Mt){Mt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=kr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Tt=null;function Vt(Y,st){if(c=st.getViewerPose(h||o),p=st,c!==null){let Mt=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ct=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let kt=0;kt<Mt.length;kt++){let Ht=Mt[kt],ge=null;if(f!==null)ge=f.getViewport(Ht);else{let we=u.getViewSubImage(d,Ht);ge=we.viewport,kt===0&&(t.setRenderTargetTextures(y,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(y))}let Zt=w[kt];Zt===void 0&&(Zt=new Oe,Zt.layers.enable(kt),Zt.viewport=new re,w[kt]=Zt),Zt.matrix.fromArray(Ht.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Ht.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ge.x,ge.y,ge.width,ge.height),kt===0&&(M.matrix.copy(Zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Zt)}let Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let kt=u.getDepthInformation(Mt[0]);kt&&kt.isValid&&kt.texture&&_.init(t,kt,i.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let ct=x[Mt],Pt=v[Mt];ct!==null&&Pt!==void 0&&Pt.update(ct,st,h||o)}Tt&&Tt(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let ae=new lf;ae.setAnimationLoop(Vt),this.setAnimationLoop=function(Y){Tt=Y},this.dispose=function(){}}},Ni=new Nn,_y=new Gt;function xy(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,af(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,v):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,Ni.copy(x),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),g.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Ni)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yy(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function h(y,v){let x=i[y.id];x===void 0&&(p(y),x=c(y),i[y.id]=x,y.addEventListener("dispose",g));let R=v.program;n.updateUBOMapping(y,R);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function c(y){let v=u();y.__bindingPointIndex=v;let x=s.createBuffer(),R=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],x=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,T=x.length;E<T;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,M=P.length;w<M;w++){let I=P[w];if(f(I,E,w,R)===!0){let F=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],B=0;for(let K=0;K<N.length;K++){let H=N[K],nt=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,F+B,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,B),B+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,x,R){let E=y.value,T=v+"_"+x;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{let P=R[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return R[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function p(y){let v=y.uniforms,x=0,R=16;for(let T=0,P=v.length;T<P;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,I=w.length;M<I;M++){let F=w[M],N=Array.isArray(F.value)?F.value:[F.value];for(let B=0,K=N.length;B<K;B++){let H=N[B],nt=_(H),G=x%R,ot=G%nt.boundary,mt=G+ot;x+=ot,mt!==0&&R-mt<nt.storage&&(x+=R-mt),F.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=nt.storage}}}let E=x%R;return E>0&&(x+=R-E),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:h,dispose:m}}var zs=class{constructor(t={}){let{canvas:e=Sm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=_i,this.toneMappingExposure=1;let x=this,R=!1,E=0,T=0,P=null,w=-1,M=null,I=new re,F=new re,N=null,B=new Et(0),K=0,H=e.width,nt=e.height,G=1,ot=null,mt=null,Tt=new re(0,0,H,nt),Vt=new re(0,0,H,nt),ae=!1,Y=new Ur,st=!1,Mt=!1,ct=new Gt,Pt=new Gt,kt=new C,Ht=new re,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function we(){return P===null?G:1}let U=n;function ln(S,k){return e.getContext(S,k)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_h}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){let k="webgl2";if(U=ln(k,S),U===null)throw ln(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Xt,qt,Rt,he,At,A,b,O,J,tt,q,wt,ht,gt,Kt,et,_t,Ct,It,xt,Yt,Bt,le,L;function lt(){Xt=new U_(U),Xt.init(),Bt=new fy(U,Xt),qt=new C_(U,Xt,t,Bt),Rt=new hy(U,Xt),qt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),he=new F_(U),At=new Jx,A=new dy(U,Xt,Rt,At,qt,Bt,he),b=new I_(x),O=new D_(x),J=new Wm(U),le=new A_(U,J),tt=new N_(U,J,he,le),q=new z_(U,tt,J,he),It=new B_(U,qt,A),et=new P_(At),wt=new Kx(x,b,O,Xt,qt,le,et),ht=new xy(x,At),gt=new Qx,Kt=new ry(Xt),Ct=new T_(x,b,O,Rt,q,f,l),_t=new ly(x,q,qt),L=new yy(U,he,qt,Rt),xt=new R_(U,Xt,he),Yt=new O_(U,Xt,he),he.programs=wt.programs,x.capabilities=qt,x.extensions=Xt,x.properties=At,x.renderLists=gt,x.shadowMap=_t,x.state=Rt,x.info=he}lt();let W=new qc(x,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(H,nt,!1))},this.getSize=function(S){return S.set(H,nt)},this.setSize=function(S,k,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,nt=k,e.width=Math.floor(S*G),e.height=Math.floor(k*G),z===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(H*G,nt*G).floor()},this.setDrawingBufferSize=function(S,k,z){H=S,nt=k,G=z,e.width=Math.floor(S*z),e.height=Math.floor(k*z),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Tt)},this.setViewport=function(S,k,z,$){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,k,z,$),Rt.viewport(I.copy(Tt).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,k,z,$){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,k,z,$),Rt.scissor(F.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){Rt.setScissorTest(ae=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(S=!0,k=!0,z=!0){let $=0;if(S){let D=!1;if(P!==null){let it=P.texture.format;D=it===Rh||it===Ah||it===Th}if(D){let it=P.texture.type,dt=it===jn||it===Vi||it===Lr||it===Ns||it===Sh||it===Eh,yt=Ct.getClearColor(),vt=Ct.getClearAlpha(),Lt=yt.r,Ut=yt.g,bt=yt.b;dt?(p[0]=Lt,p[1]=Ut,p[2]=bt,p[3]=vt,U.clearBufferuiv(U.COLOR,0,p)):(_[0]=Lt,_[1]=Ut,_[2]=bt,_[3]=vt,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}k&&($|=U.DEPTH_BUFFER_BIT),z&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),Kt.dispose(),At.dispose(),b.dispose(),O.dispose(),q.dispose(),le.dispose(),L.dispose(),wt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Zh),W.removeEventListener("sessionend",Kh),Ti.stop()};function j(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=he.autoReset,k=_t.enabled,z=_t.autoUpdate,$=_t.needsUpdate,D=_t.type;lt(),he.autoReset=S,_t.enabled=k,_t.autoUpdate=z,_t.needsUpdate=$,_t.type=D}function ut(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Dt(S){let k=S.target;k.removeEventListener("dispose",Dt),ve(k)}function ve(S){ze(S),At.remove(S)}function ze(S){let k=At.get(S).programs;k!==void 0&&(k.forEach(function(z){wt.releaseProgram(z)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,z,$,D,it){k===null&&(k=ge);let dt=D.isMesh&&D.matrixWorld.determinant()<0,yt=op(S,k,z,$,D);Rt.setMaterial($,dt);let vt=z.index,Lt=1;if($.wireframe===!0){if(vt=tt.getWireframeAttribute(z),vt===void 0)return;Lt=2}let Ut=z.drawRange,bt=z.attributes.position,Jt=Ut.start*Lt,ce=(Ut.start+Ut.count)*Lt;it!==null&&(Jt=Math.max(Jt,it.start*Lt),ce=Math.min(ce,(it.start+it.count)*Lt)),vt!==null?(Jt=Math.max(Jt,0),ce=Math.min(ce,vt.count)):bt!=null&&(Jt=Math.max(Jt,0),ce=Math.min(ce,bt.count));let ue=ce-Jt;if(ue<0||ue===1/0)return;le.setup(D,$,yt,z,vt);let Ye,Qt=xt;if(vt!==null&&(Ye=J.get(vt),Qt=Yt,Qt.setIndex(Ye)),D.isMesh)$.wireframe===!0?(Rt.setLineWidth($.wireframeLinewidth*we()),Qt.setMode(U.LINES)):Qt.setMode(U.TRIANGLES);else if(D.isLine){let St=$.linewidth;St===void 0&&(St=1),Rt.setLineWidth(St*we()),D.isLineSegments?Qt.setMode(U.LINES):D.isLineLoop?Qt.setMode(U.LINE_LOOP):Qt.setMode(U.LINE_STRIP)}else D.isPoints?Qt.setMode(U.POINTS):D.isSprite&&Qt.setMode(U.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Qt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let St=D._multiDrawStarts,$n=D._multiDrawCounts,te=D._multiDrawCount,xn=vt?J.get(vt).bytesPerElement:1,os=At.get($).currentProgram.getUniforms();for(let en=0;en<te;en++)os.setValue(U,"_gl_DrawID",en),Qt.render(St[en]/xn,$n[en])}else if(D.isInstancedMesh)Qt.renderInstances(Jt,ue,D.count);else if(z.isInstancedBufferGeometry){let St=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,$n=Math.min(z.instanceCount,St);Qt.renderInstances(Jt,ue,$n)}else Qt.render(Jt,ue)};function ne(S,k,z){S.transparent===!0&&S.side===wn&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,go(S,k,z),S.side=xi,S.needsUpdate=!0,go(S,k,z),S.side=wn):go(S,k,z)}this.compile=function(S,k,z=null){z===null&&(z=S),m=Kt.get(z),m.init(k),v.push(m),z.traverseVisible(function(D){D.isLight&&D.layers.test(k.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),S!==z&&S.traverseVisible(function(D){D.isLight&&D.layers.test(k.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let $=new Set;return S.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let it=D.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let yt=it[dt];ne(yt,z,D),$.add(yt)}else ne(it,z,D),$.add(it)}),v.pop(),m=null,$},this.compileAsync=function(S,k,z=null){let $=this.compile(S,k,z);return new Promise(D=>{function it(){if($.forEach(function(dt){At.get(dt).currentProgram.isReady()&&$.delete(dt)}),$.size===0){D(S);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let _n=null;function zn(S){_n&&_n(S)}function Zh(){Ti.stop()}function Kh(){Ti.start()}let Ti=new lf;Ti.setAnimationLoop(zn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(S){_n=S,W.setAnimationLoop(S),S===null?Ti.stop():Ti.start()},W.addEventListener("sessionstart",Zh),W.addEventListener("sessionend",Kh),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,k,P),m=Kt.get(S,v.length),m.init(k),v.push(m),Pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Pt),Mt=this.localClippingEnabled,st=et.init(this.clippingPlanes,Mt),g=gt.get(S,y.length),g.init(),y.push(g),W.enabled===!0&&W.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&Qa(it,k,-1/0,x.sortObjects)}Qa(S,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ot,mt),Zt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Zt&&Ct.addToRenderList(g,S),this.info.render.frame++,st===!0&&et.beginShadows();let z=m.state.shadowsArray;_t.render(z,S,k),st===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,D=g.transmissive;if(m.setupLights(),k.isArrayCamera){let it=k.cameras;if(D.length>0)for(let dt=0,yt=it.length;dt<yt;dt++){let vt=it[dt];jh($,D,S,vt)}Zt&&Ct.render(S);for(let dt=0,yt=it.length;dt<yt;dt++){let vt=it[dt];Jh(g,S,vt,vt.viewport)}}else D.length>0&&jh($,D,S,k),Zt&&Ct.render(S),Jh(g,S,k);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,k),le.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],st===!0&&et.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Qa(S,k,z,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){$&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Pt);let dt=q.update(S),yt=S.material;yt.visible&&g.push(S,dt,yt,z,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let dt=q.update(S),yt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ht.copy(dt.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(Pt)),Array.isArray(yt)){let vt=dt.groups;for(let Lt=0,Ut=vt.length;Lt<Ut;Lt++){let bt=vt[Lt],Jt=yt[bt.materialIndex];Jt&&Jt.visible&&g.push(S,dt,Jt,z,Ht.z,bt)}}else yt.visible&&g.push(S,dt,yt,z,Ht.z,null)}}let it=S.children;for(let dt=0,yt=it.length;dt<yt;dt++)Qa(it[dt],k,z,$)}function Jh(S,k,z,$){let D=S.opaque,it=S.transmissive,dt=S.transparent;m.setupLightsView(z),st===!0&&et.setGlobalState(x.clippingPlanes,z),$&&Rt.viewport(I.copy($)),D.length>0&&mo(D,k,z),it.length>0&&mo(it,k,z),dt.length>0&&mo(dt,k,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function jh(S,k,z,$){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Fe(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?on:jn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let it=m.state.transmissionRenderTarget[$.id],dt=$.viewport||I;it.setSize(dt.z,dt.w);let yt=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(B),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&Ct.render(z);let vt=x.toneMapping;x.toneMapping=_i;let Lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),st===!0&&et.setGlobalState(x.clippingPlanes,$),mo(S,z,$),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let bt=0,Jt=k.length;bt<Jt;bt++){let ce=k[bt],ue=ce.object,Ye=ce.geometry,Qt=ce.material,St=ce.group;if(Qt.side===wn&&ue.layers.test($.layers)){let $n=Qt.side;Qt.side=Ze,Qt.needsUpdate=!0,Qh(ue,z,$,Ye,Qt,St),Qt.side=$n,Qt.needsUpdate=!0,Ut=!0}}Ut===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}x.setRenderTarget(yt),x.setClearColor(B,K),Lt!==void 0&&($.viewport=Lt),x.toneMapping=vt}function mo(S,k,z){let $=k.isScene===!0?k.overrideMaterial:null;for(let D=0,it=S.length;D<it;D++){let dt=S[D],yt=dt.object,vt=dt.geometry,Lt=$===null?dt.material:$,Ut=dt.group;yt.layers.test(z.layers)&&Qh(yt,k,z,vt,Lt,Ut)}}function Qh(S,k,z,$,D,it){S.onBeforeRender(x,k,z,$,D,it),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),D.onBeforeRender(x,k,z,$,S,it),D.transparent===!0&&D.side===wn&&D.forceSinglePass===!1?(D.side=Ze,D.needsUpdate=!0,x.renderBufferDirect(z,k,$,D,S,it),D.side=xi,D.needsUpdate=!0,x.renderBufferDirect(z,k,$,D,S,it),D.side=wn):x.renderBufferDirect(z,k,$,D,S,it),S.onAfterRender(x,k,z,$,D,it)}function go(S,k,z){k.isScene!==!0&&(k=ge);let $=At.get(S),D=m.state.lights,it=m.state.shadowsArray,dt=D.state.version,yt=wt.getParameters(S,D.state,it,k,z),vt=wt.getProgramCacheKey(yt),Lt=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?O:b).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",Dt),Lt=new Map,$.programs=Lt);let Ut=Lt.get(vt);if(Ut!==void 0){if($.currentProgram===Ut&&$.lightsStateVersion===dt)return eu(S,yt),Ut}else yt.uniforms=wt.getUniforms(S),S.onBeforeCompile(yt,x),Ut=wt.acquireProgram(yt,vt),Lt.set(vt,Ut),$.uniforms=yt.uniforms;let bt=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=et.uniform),eu(S,yt),$.needsLights=lp(S),$.lightsStateVersion=dt,$.needsLights&&(bt.ambientLightColor.value=D.state.ambient,bt.lightProbe.value=D.state.probe,bt.directionalLights.value=D.state.directional,bt.directionalLightShadows.value=D.state.directionalShadow,bt.spotLights.value=D.state.spot,bt.spotLightShadows.value=D.state.spotShadow,bt.rectAreaLights.value=D.state.rectArea,bt.ltc_1.value=D.state.rectAreaLTC1,bt.ltc_2.value=D.state.rectAreaLTC2,bt.pointLights.value=D.state.point,bt.pointLightShadows.value=D.state.pointShadow,bt.hemisphereLights.value=D.state.hemi,bt.directionalShadowMap.value=D.state.directionalShadowMap,bt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,bt.spotShadowMap.value=D.state.spotShadowMap,bt.spotLightMatrix.value=D.state.spotLightMatrix,bt.spotLightMap.value=D.state.spotLightMap,bt.pointShadowMap.value=D.state.pointShadowMap,bt.pointShadowMatrix.value=D.state.pointShadowMatrix),$.currentProgram=Ut,$.uniformsList=null,Ut}function tu(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ps.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function eu(S,k){let z=At.get(S);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function op(S,k,z,$,D){k.isScene!==!0&&(k=ge),A.resetTextureUnits();let it=k.fog,dt=$.isMeshStandardMaterial?k.environment:null,yt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Js,vt=($.isMeshStandardMaterial?O:b).get($.envMap||dt),Lt=$.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),bt=!!z.morphAttributes.position,Jt=!!z.morphAttributes.normal,ce=!!z.morphAttributes.color,ue=_i;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ue=x.toneMapping);let Ye=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qt=Ye!==void 0?Ye.length:0,St=At.get($),$n=m.state.lights;if(st===!0&&(Mt===!0||S!==M)){let cn=S===M&&$.id===w;et.setState($,S,cn)}let te=!1;$.version===St.__version?(St.needsLights&&St.lightsStateVersion!==$n.state.version||St.outputColorSpace!==yt||D.isBatchedMesh&&St.batching===!1||!D.isBatchedMesh&&St.batching===!0||D.isBatchedMesh&&St.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&St.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&St.instancing===!1||!D.isInstancedMesh&&St.instancing===!0||D.isSkinnedMesh&&St.skinning===!1||!D.isSkinnedMesh&&St.skinning===!0||D.isInstancedMesh&&St.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&St.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&St.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&St.instancingMorph===!1&&D.morphTexture!==null||St.envMap!==vt||$.fog===!0&&St.fog!==it||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==et.numPlanes||St.numIntersection!==et.numIntersection)||St.vertexAlphas!==Lt||St.vertexTangents!==Ut||St.morphTargets!==bt||St.morphNormals!==Jt||St.morphColors!==ce||St.toneMapping!==ue||St.morphTargetsCount!==Qt)&&(te=!0):(te=!0,St.__version=$.version);let xn=St.currentProgram;te===!0&&(xn=go($,k,D));let os=!1,en=!1,ar=!1,de=xn.getUniforms(),Ln=St.uniforms;if(Rt.useProgram(xn.program)&&(os=!0,en=!0,ar=!0),$.id!==w&&(w=$.id,en=!0),os||M!==S){Rt.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),Tm(ct),Am(ct),de.setValue(U,"projectionMatrix",ct)):de.setValue(U,"projectionMatrix",S.projectionMatrix),de.setValue(U,"viewMatrix",S.matrixWorldInverse);let oi=de.map.cameraPosition;oi!==void 0&&oi.setValue(U,kt.setFromMatrixPosition(S.matrixWorld)),qt.logarithmicDepthBuffer&&de.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&de.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,en=!0,ar=!0)}if(D.isSkinnedMesh){de.setOptional(U,D,"bindMatrix"),de.setOptional(U,D,"bindMatrixInverse");let cn=D.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),de.setValue(U,"boneTexture",cn.boneTexture,A))}D.isBatchedMesh&&(de.setOptional(U,D,"batchingTexture"),de.setValue(U,"batchingTexture",D._matricesTexture,A),de.setOptional(U,D,"batchingIdTexture"),de.setValue(U,"batchingIdTexture",D._indirectTexture,A),de.setOptional(U,D,"batchingColorTexture"),D._colorsTexture!==null&&de.setValue(U,"batchingColorTexture",D._colorsTexture,A));let lr=z.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&It.update(D,z,xn),(en||St.receiveShadow!==D.receiveShadow)&&(St.receiveShadow=D.receiveShadow,de.setValue(U,"receiveShadow",D.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ln.envMap.value=vt,Ln.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Ln.envMapIntensity.value=k.environmentIntensity),en&&(de.setValue(U,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&ap(Ln,ar),it&&$.fog===!0&&ht.refreshFogUniforms(Ln,it),ht.refreshMaterialUniforms(Ln,$,G,nt,m.state.transmissionRenderTarget[S.id]),Ps.upload(U,tu(St),Ln,A)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ps.upload(U,tu(St),Ln,A),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&de.setValue(U,"center",D.center),de.setValue(U,"modelViewMatrix",D.modelViewMatrix),de.setValue(U,"normalMatrix",D.normalMatrix),de.setValue(U,"modelMatrix",D.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let cn=$.uniformsGroups;for(let oi=0,ai=cn.length;oi<ai;oi++){let nu=cn[oi];L.update(nu,xn),L.bind(nu,xn)}}return xn}function ap(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function lp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,k,z){At.get(S.texture).__webglTexture=k,At.get(S.depthTexture).__webglTexture=z;let $=At.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=z===void 0,$.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){let z=At.get(S);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,z=0){P=S,E=k,T=z;let $=!0,D=null,it=!1,dt=!1;if(S){let vt=At.get(S);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(vt.__hasExternalTextures)A.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let bt=S.depthTexture;if(vt.__boundDepthTexture!==bt){if(bt!==null&&At.has(bt)&&(S.width!==bt.image.width||S.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let Lt=S.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(dt=!0);let Ut=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[k])?D=Ut[k][z]:D=Ut[k],it=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?D=At.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?D=Ut[z]:D=Ut,I.copy(S.viewport),F.copy(S.scissor),N=S.scissorTest}else I.copy(Tt).multiplyScalar(G).floor(),F.copy(Vt).multiplyScalar(G).floor(),N=ae;if(Rt.bindFramebuffer(U.FRAMEBUFFER,D)&&$&&Rt.drawBuffers(S,D),Rt.viewport(I),Rt.scissor(F),Rt.setScissorTest(N),it){let vt=At.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,z)}else if(dt){let vt=At.get(S.texture),Lt=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.__webglTexture,z||0,Lt)}w=-1},this.readRenderTargetPixels=function(S,k,z,$,D,it,dt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){Rt.bindFramebuffer(U.FRAMEBUFFER,yt);try{let vt=S.texture,Lt=vt.format,Ut=vt.type;if(!qt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&z>=0&&z<=S.height-D&&U.readPixels(k,z,$,D,Bt.convert(Lt),Bt.convert(Ut),it)}finally{let vt=P!==null?At.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(S,k,z,$,D,it,dt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){let vt=S.texture,Lt=vt.format,Ut=vt.type;if(!qt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-$&&z>=0&&z<=S.height-D){Rt.bindFramebuffer(U.FRAMEBUFFER,yt);let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(k,z,$,D,Bt.convert(Lt),Bt.convert(Ut),0);let Jt=P!==null?At.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Jt);let ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Em(U,ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(bt),U.deleteSync(ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,z=0){S.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);let $=Math.pow(2,-z),D=Math.floor(S.image.width*$),it=Math.floor(S.image.height*$),dt=k!==null?k.x:0,yt=k!==null?k.y:0;A.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,dt,yt,D,it),Rt.unbindTexture()},this.copyTextureToTexture=function(S,k,z=null,$=null,D=0){S.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],k=arguments[2],D=arguments[3]||0,z=null);let it,dt,yt,vt,Lt,Ut,bt,Jt,ce,ue=S.isCompressedTexture?S.mipmaps[D]:S.image;z!==null?(it=z.max.x-z.min.x,dt=z.max.y-z.min.y,yt=z.isBox3?z.max.z-z.min.z:1,vt=z.min.x,Lt=z.min.y,Ut=z.isBox3?z.min.z:0):(it=ue.width,dt=ue.height,yt=ue.depth||1,vt=0,Lt=0,Ut=0),$!==null?(bt=$.x,Jt=$.y,ce=$.z):(bt=0,Jt=0,ce=0);let Ye=Bt.convert(k.format),Qt=Bt.convert(k.type),St;k.isData3DTexture?(A.setTexture3D(k,0),St=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),St=U.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),St=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let $n=U.getParameter(U.UNPACK_ROW_LENGTH),te=U.getParameter(U.UNPACK_IMAGE_HEIGHT),xn=U.getParameter(U.UNPACK_SKIP_PIXELS),os=U.getParameter(U.UNPACK_SKIP_ROWS),en=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);let ar=S.isDataArrayTexture||S.isData3DTexture,de=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ln=At.get(S),lr=At.get(k),cn=At.get(Ln.__renderTarget),oi=At.get(lr.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<yt;ai++)ar&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(S).__webglTexture,D,Ut+ai),S.isDepthTexture?(de&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(k).__webglTexture,D,ce+ai),U.blitFramebuffer(vt,Lt,it,dt,bt,Jt,it,dt,U.DEPTH_BUFFER_BIT,U.NEAREST)):de?U.copyTexSubImage3D(St,D,bt,Jt,ce+ai,vt,Lt,it,dt):U.copyTexSubImage2D(St,D,bt,Jt,ce+ai,vt,Lt,it,dt);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else de?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(St,D,bt,Jt,ce,it,dt,yt,Ye,Qt,ue.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(St,D,bt,Jt,ce,it,dt,yt,Ye,ue.data):U.texSubImage3D(St,D,bt,Jt,ce,it,dt,yt,Ye,Qt,ue):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,D,bt,Jt,it,dt,Ye,Qt,ue.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,D,bt,Jt,ue.width,ue.height,Ye,ue.data):U.texSubImage2D(U.TEXTURE_2D,D,bt,Jt,it,dt,Ye,Qt,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,$n),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),U.pixelStorei(U.UNPACK_SKIP_PIXELS,xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,os),U.pixelStorei(U.UNPACK_SKIP_IMAGES,en),D===0&&k.generateMipmaps&&U.generateMipmap(St),Rt.unbindTexture()},this.copyTextureToTexture3D=function(S,k,z=null,$=null,D=0){return S.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,$=arguments[1]||null,S=arguments[2],k=arguments[3],D=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,z,$,D)},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Rt.unbindTexture()},this.resetState=function(){E=0,T=0,P=null,Rt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var $s=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var An=class extends ti{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ga=new C,_a=new C,Ed=new Gt,Mr=new yi,Ho=new Hi,$l=new C,Td=new C,xa=class extends Pe{constructor(t=new ie,e=new An){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ga.fromBufferAttribute(e,i-1),_a.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ga.distanceTo(_a);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Ed.copy(i).invert(),Mr.copy(t.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=h){let m=c.getX(_),y=c.getX(_+1),v=Go(this,t,Mr,l,m,y);v&&e.push(v)}if(this.isLineLoop){let _=c.getX(p-1),g=c.getX(f),m=Go(this,t,Mr,l,_,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=h){let m=Go(this,t,Mr,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=Go(this,t,Mr,l,p-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Go(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(ga.fromBufferAttribute(o,i),_a.fromBufferAttribute(o,r),e.distanceSqToSegment(ga,_a,$l,Td)>n)return;$l.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo($l);if(!(l<t.near||l>t.far))return{distance:l,point:Td.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Ad=new C,Rd=new C,Fn=class extends xa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ad.fromBufferAttribute(e,i),Rd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ad.distanceTo(Rd);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nr=class extends xa{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Or=class extends ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new Gt,Yc=new yi,Wo=new Hi,Xo=new C,ya=class extends Pe{constructor(t=new ie,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;Cd.copy(i).invert(),Yc.copy(t.ray).applyMatrix4(Cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=h.getX(p);Xo.fromBufferAttribute(u,g),Pd(Xo,g,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Xo.fromBufferAttribute(u,p),Pd(Xo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pd(s,t,e,n,i,r,o){let a=Yc.distanceSqToPoint(s);if(a<e){let l=new C;Yc.closestPointToPoint(s,l),l.applyMatrix4(n);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ei=class extends rn{constructor(t,e,n,i,r,o,a,l,h){super(t,e,n,i,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Q:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],r=[],o=[],a=new C,l=new Gt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ce(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends Fr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){i(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var qo=new C,Vl=new Ih,Hl=new Ih,Gl=new Ih,Kc=class extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=i[(a-1)%r]:(qo.subVectors(i[0],i[1]).add(i[0]),h=qo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(qo.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Vl.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,_,g),Hl.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,_,g),Gl.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,_,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Hl.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Gl.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Vl.calc(l),Hl.calc(l),Gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function vy(s,t){let e=1-s;return e*e*t}function by(s,t){return 2*(1-s)*s*t}function My(s,t){return s*s*t}function Rr(s,t,e,n){return vy(s,t)+by(s,e)+My(s,n)}function wy(s,t){let e=1-s;return e*e*e*t}function Sy(s,t){let e=1-s;return 3*e*e*s*t}function Ey(s,t){return 3*(1-s)*s*s*t}function Ty(s,t){return s*s*s*t}function Cr(s,t,e,n,i){return wy(s,t)+Sy(s,e)+Ey(s,n)+Ty(s,i)}var va=class extends pn{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends pn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y),Cr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends pn{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends pn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends pn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends pn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y),Rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],h=i[o],c=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Id(a,l.x,h.x,c.x,u.x),Id(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Q().fromArray(i))}return this}},Ld=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:Kc,CubicBezierCurve:va,CubicBezierCurve3:Jc,EllipseCurve:Fr,LineCurve:ba,LineCurve3:jc,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Qc,SplineCurve:wa}),th=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ld[i.type]().fromJSON(i))}return this}},Br=class extends th{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ba(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ma(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new va(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let h=new Fr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zr=class s extends ie{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ce(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new C,d=new Q,f=new C,p=new C,_=new C,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=e;y++){let v=n+y*c*i,x=Math.sin(v),R=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=l[3*E+0]*x,P=l[3*E+1],w=l[3*E+0]*R;h.push(T,P,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,R=x,E=x+t.length,T=x+t.length+1,P=x+1;r.push(R,E,P),r.push(T,P,E)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Gi=class s extends zr{constructor(t=1,e=1,n=4,i=8){let r=new Br;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Vs=class s extends ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new C,c=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hs=class s extends ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function y(){let x=new C,R=new C,E=0,T=(e-t)/n;for(let P=0;P<=r;P++){let w=[],M=P/r,I=M*(e-t)+t;for(let F=0;F<=i;F++){let N=F/i,B=N*l+a,K=Math.sin(B),H=Math.cos(B);R.x=I*K,R.y=-M*n+g,R.z=I*H,u.push(R.x,R.y,R.z),x.set(K,T,H).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-M),w.push(p++)}_.push(w)}for(let P=0;P<i;P++)for(let w=0;w<r;w++){let M=_[w][P],I=_[w+1][P],F=_[w+1][P+1],N=_[w][P+1];(t>0||w!==0)&&(c.push(M,I,N),E+=3),(e>0||w!==r-1)&&(c.push(I,F,N),E+=3)}h.addGroup(m,E,0),m+=E}function v(x){let R=p,E=new Q,T=new C,P=0,w=x===!0?t:e,M=x===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let I=p;for(let F=0;F<=i;F++){let B=F/i*l+a,K=Math.cos(B),H=Math.sin(B);T.x=w*H,T.y=g*M,T.z=w*K,u.push(T.x,T.y,T.z),d.push(0,M,0),E.x=K*.5+.5,E.y=H*.5*M+.5,f.push(E.x,E.y),p++}for(let F=0;F<i;F++){let N=R+F,B=I+F;x===!0?c.push(B,B+1,N):c.push(B+1,B,N),P+=3}h.addGroup(m,P,x===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var eh=class s extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),h(n),c(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new C,x=new C,R=new C;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],x),f(e[E+2],R),l(v,x,R,y)}function l(y,v,x,R){let E=R+1,T=[];for(let P=0;P<=E;P++){T[P]=[];let w=y.clone().lerp(x,P/E),M=v.clone().lerp(x,P/E),I=E-P;for(let F=0;F<=I;F++)F===0&&P===E?T[P][F]=w:T[P][F]=w.clone().lerp(M,F/I)}for(let P=0;P<E;P++)for(let w=0;w<2*(E-P)-1;w++){let M=Math.floor(w/2);w%2===0?(d(T[P][M+1]),d(T[P+1][M]),d(T[P][M])):(d(T[P][M+1]),d(T[P+1][M+1]),d(T[P+1][M]))}}function h(y){let v=new C;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function c(){let y=new C;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=g(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;o.push(x,1-R)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],x=o[y+2],R=o[y+4],E=Math.max(v,x,R),T=Math.min(v,x,R);E>.9&&T<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function p(){let y=new C,v=new C,x=new C,R=new C,E=new Q,T=new Q,P=new Q;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),R.copy(y).add(v).add(x).divideScalar(3);let I=g(R);_(E,M+0,y,I),_(T,M+2,v,I),_(P,M+4,x,I)}}function _(y,v,x,R){R<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Yo=new C,Zo=new C,Wl=new C,Ko=new gi,Gs=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Rs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(h[0]=o.getX(p),h[1]=o.getX(p+1),h[2]=o.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:_,b:g,c:m}=Ko;if(_.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),Ko.getNormal(Wl),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let v=(y+1)%3,x=u[y],R=u[v],E=Ko[c[y]],T=Ko[c[v]],P=`${x}_${R}`,w=`${R}_${x}`;w in d&&d[w]?(Wl.dot(d[w].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(T.x,T.y,T.z)),d[w]=null):P in d||(d[P]={index0:h[y],index1:h[v],normal:Wl.clone()})}}for(let p in d)if(d[p]){let{index0:_,index1:g}=d[p];Yo.fromBufferAttribute(a,_),Zo.fromBufferAttribute(a,g),f.push(Yo.x,Yo.y,Yo.z),f.push(Zo.x,Zo.y,Zo.z)}this.setAttribute("position",new Ot(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},$r=class extends Br{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Br().fromJSON(i))}return this}},Ay={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ff(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,d,f;if(n&&(r=Ly(s,t,r,e)),s.length>80*e){a=h=s[0],l=c=s[1];for(let p=e;p<i;p+=e)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return Vr(r,o,e,a,l,f,0),o}};function ff(s,t,e,n,i){let r,o;if(i===Hy(s,t,e,n)>0)for(r=t;r<e;r+=n)o=kd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=kd(r,s[r],s[r+1],o);return o&&Ua(o,o.next)&&(Gr(o),o=o.next),o}function Wi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ua(e,e.next)||xe(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Oy(s,n,i,r);let a=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?Cy(s,n,i,r):Ry(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),Gr(s),s=h.next,a=h.next;continue}if(s=h,s===a){o?o===1?(s=Py(Wi(s),t,e),Vr(s,t,e,n,i,r,2)):o===2&&Iy(s,t,e,n,i,r):Vr(Wi(s),t,e,n,i,r,1);break}}}function Ry(s){let t=s.prev,e=s,n=s.next;if(xe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=i<r?i<o?i:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h,p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Es(i,a,r,l,o,h,p.x,p.y)&&xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cy(s,t,e,n){let i=s.prev,r=s,o=s.next;if(xe(i,r,o)>=0)return!1;let a=i.x,l=r.x,h=o.x,c=i.y,u=r.y,d=o.y,f=a<l?a<h?a:h:l<h?l:h,p=c<u?c<d?c:d:u<d?u:d,_=a>l?a>h?a:h:l>h?l:h,g=c>u?c>d?c:d:u>d?u:d,m=nh(f,p,t,e,n),y=nh(_,g,t,e,n),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Es(a,c,l,u,h,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Es(a,c,l,u,h,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Es(a,c,l,u,h,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Es(a,c,l,u,h,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Py(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ua(i,r)&&pf(i,n,n.next,r)&&Hr(i,r)&&Hr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Gr(n),Gr(n.next),n=s=r),n=n.next}while(n!==s);return Wi(n)}function Iy(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zy(o,a)){let l=mf(o,a);o=Wi(o,o.next),l=Wi(l,l.next),Vr(o,t,e,n,i,r,0),Vr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ly(s,t,e,n){let i=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,h=ff(s,a,l,n,!1),h===h.next&&(h.steiner=!0),i.push(By(h));for(i.sort(ky),r=0;r<i.length;r++)e=Dy(i[r],e);return e}function ky(s,t){return s.x-t.x}function Dy(s,t){let e=Uy(s,t);if(!e)return t;let n=mf(e,s);return Wi(n,n.next),Wi(e,e.next)}function Uy(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,h=i.y,c=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Es(o<h?r:n,o,l,h,o<h?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hr(e,s)&&(u<c||u===c&&(e.x>i.x||e.x===i.x&&Ny(i,e)))&&(i=e,c=u)),e=e.next;while(e!==a);return i}function Ny(s,t){return xe(s.prev,s,t.prev)<0&&xe(t.next,s,s.next)<0}function Oy(s,t,e,n){let i=s;do i.z===0&&(i.z=nh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Fy(i)}function Fy(s){let t,e,n,i,r,o,a,l,h=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(o>1);return s}function nh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function By(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Es(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function zy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$y(s,t)&&(Hr(s,t)&&Hr(t,s)&&Vy(s,t)&&(xe(s.prev,s,t.prev)||xe(s,t.prev,t))||Ua(s,t)&&xe(s.prev,s,s.next)>0&&xe(t.prev,t,t.next)>0)}function xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ua(s,t){return s.x===t.x&&s.y===t.y}function pf(s,t,e,n){let i=jo(xe(s,t,e)),r=jo(xe(s,t,n)),o=jo(xe(e,n,s)),a=jo(xe(e,n,t));return!!(i!==r&&o!==a||i===0&&Jo(s,e,t)||r===0&&Jo(s,n,t)||o===0&&Jo(e,s,n)||a===0&&Jo(e,t,n))}function Jo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function jo(s){return s>0?1:s<0?-1:0}function $y(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Hr(s,t){return xe(s.prev,s,s.next)<0?xe(s,t,s.next)>=0&&xe(s,s.prev,t)>=0:xe(s,t,s.prev)<0||xe(s,s.next,t)<0}function Vy(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function mf(s,t){let e=new ih(s.i,s.x,s.y),n=new ih(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kd(s,t,e,n){let i=new ih(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ih(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Pr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Dd(t),Ud(n,t);let o=t.length;e.forEach(Dd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ud(n,e[l]);let a=Ay.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ud(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ws=class s extends eh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Wr=class s extends ie{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/i,f=new C,p=new Q;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}u+=d}for(let _=0;_<i;_++){let g=_*(n+1);for(let m=0;m<n;m++){let y=m+g,v=y,x=y+n+1,R=y+n+2,E=y+1;a.push(v,x,E),a.push(x,R,E)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sa=class s extends ie{constructor(t=new $r([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ot(i,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function h(c){let u=i.length/3,d=c.extractPoints(e),f=d.shape,p=d.holes;Pr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];Pr.isClockWise(y)===!0&&(p[g]=y.reverse())}let _=Pr.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){let y=f[g];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){let y=_[g],v=y[0]+u,x=y[1]+u,R=y[2]+u;n.push(v,x,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gy(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Gy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Rn=class s extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new C,d=new C,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+x,1-v),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=c[m][y+1],x=c[m][y],R=c[m+1][y],E=c[m+1][y+1];(m!==0||o>0)&&f.push(v,x,E),(m!==n-1||l<Math.PI)&&f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xi=class s extends ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],h=[],c=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let _=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let _=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,y=(i+1)*f+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ea=class extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},se=class extends ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Xs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends Xs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-n;break;case Pu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,l=2*n-e;break;case Pu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,v=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let R=0;R!==a;++R)r[R]=m*o[c+R]+y*o[h+R]+v*o[l+R]+x*o[u+R];return r}},rh=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},oh=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Wy(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ic;var qi=class extends Cn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ra;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends Cn{};ah.prototype.ValueTypeName="color";var lh=class extends Cn{};lh.prototype.ValueTypeName="number";var ch=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)Tn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ta=class extends Cn{InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ra;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends Cn{};hh.prototype.ValueTypeName="vector";var uh=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null}}},Xy=new uh,dh=class{constructor(t){this.manager=t!==void 0?t:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ys=class extends qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xl=new Gt,Nd=new C,Od=new C,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fd=new Gt,wr=new C,ql=new C,fh=class extends Aa{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(t.matrixWorld),n.position.copy(wr),ql.copy(n.position),ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ql),n.updateMatrixWorld(),i.makeTranslation(-wr.x,-wr.y,-wr.z),Fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd)}},Ra=class extends qs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ph=class extends Aa{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Zs=class extends qs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ks=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Bd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Bd(){return performance.now()}var Lh="\\[\\]\\.:\\/",qy=new RegExp("["+Lh+"]","g"),kh="[^"+Lh+"]",Yy="[^"+Lh.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",kh),Ky=/(WCOD+)?/.source.replace("WCOD",Yy),Jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Qy=new RegExp("^"+Zy+Ky+Jy+jy+"$"),tv=["material","materials","bones","map"],mh=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(t){let e=Qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=mh;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ab=new Float32Array(1);var zd=new Gt,Ca=class{constructor(t,e,n=0,i=1/0){this.ray=new yi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(t,e=!0,n=[]){return gh(t,this,n,e),n.sort($d),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)gh(t[i],this,n,e);return n.sort($d),n}};function $d(s,t){return s.distance-t.distance}function gh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],t,e,!0)}}var Xr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pa=class extends Fn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ie;r.setIndex(new Ae(n,1)),r.setAttribute("position",new Ot(i,3)),super(r,new An({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ia=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_h);var _f={type:"change"},Uh={type:"start"},yf={type:"end"},Na=new yi,xf=new Mn,ev=Math.cos(70*sf.DEG2RAD),De=new C,Je=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dh=1e-6,Oa=class extends Ia{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Tn,this._lastTargetPosition=new C,this._quat=new Tn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xr,this._sphericalDelta=new Xr,this._scale=1,this._panOffset=new C,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new C,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iv.bind(this),this._onPointerDown=nv.bind(this),this._onPointerUp=sv.bind(this),this._onContextMenu=uv.bind(this),this._onMouseWheel=av.bind(this),this._onKeyDown=lv.bind(this),this._onTouchStart=cv.bind(this),this._onTouchMove=hv.bind(this),this._onMouseDown=rv.bind(this),this._onMouseMove=ov.bind(this),this._interceptControlDown=dv.bind(this),this._interceptControlUp=fv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_f),this.update(),this.state=oe.NONE}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Je:n>Math.PI&&(n-=Je),i<-Math.PI?i+=Je:i>Math.PI&&(i-=Je),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=De.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new C(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Na.origin.copy(this.object.position),Na.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Na.direction))<ev?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Na.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dh||this._lastTargetPosition.distanceToSquared(this.target)>Dh?(this.dispatchEvent(_f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Je/60*this.autoRotateSpeed*t:Je/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;De.copy(i).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function iv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function sv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=oe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rv(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=oe.DOLLY;break;case Ki.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=oe.ROTATE}break;case Ki.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Uh)}function ov(s){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function av(s){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(s.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(yf))}function lv(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function cv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=oe.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=oe.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Uh)}function hv(s){switch(this._trackPointer(s),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=oe.NONE}}function uv(s){this.enabled!==!1&&s.preventDefault()}function dv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var an=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},pv=new Bs(-1,1,1,-1,0,1),Nh=class extends ie{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}},mv=new Nh,bi=class{constructor(t){this._mesh=new jt(mv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ba=class extends an{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vi.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new bi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qr=class extends an{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},za=class extends an{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $a=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Q);this._width=n.width,this._height=n.height,e=new Fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ba(Fa),this.copyPass.material.blending=Un,this.clock=new Ks}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qr!==void 0&&(o instanceof qr?n=!0:o instanceof za&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Va=class extends an{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var vf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Qs=class s extends an{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Q(t.x,t.y):new Q(256,256),this.clearColor=new Et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fe(r,o,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Fe(r,o,{type:on});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Fe(r,o,{type:on});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=vf;this.highPassUniforms=vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Q(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Fa;this.copyUniforms=vi.clone(c.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Is,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Et,this.oldClearAlpha=1,this.basic=new fn,this.fsQuad=new bi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Qs.BlurDirectionX=new Q(1,0);Qs.BlurDirectionY=new Q(0,1);var bf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ha=class extends an{constructor(){super();let t=bf;this.uniforms=vi.clone(t.uniforms),this.material=new Ea({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Wt.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ji?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Yr=class extends Pe{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Q(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},tr=new C,Mf=new Gt,wf=new Gt,Sf=new C,Ef=new C,Ga=class{constructor(t={}){let e=this,n,i,r,o,a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:n,height:i}},this.render=function(p,_){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Mf.copy(_.matrixWorldInverse),wf.multiplyMatrices(_.projectionMatrix,Mf),c(p,p,_),f(p)},this.setSize=function(p,_){n=p,i=_,r=n/2,o=i/2,l.style.width=p+"px",l.style.height=_+"px"};function h(p){p.isCSS2DObject&&(p.element.style.display="none");for(let _=0,g=p.children.length;_<g;_++)h(p.children[_])}function c(p,_,g){if(p.visible===!1){h(p);return}if(p.isCSS2DObject){tr.setFromMatrixPosition(p.matrixWorld),tr.applyMatrix4(wf);let m=tr.z>=-1&&tr.z<=1&&p.layers.test(g.layers)===!0,y=p.element;y.style.display=m===!0?"":"none",m===!0&&(p.onBeforeRender(e,_,g),y.style.transform="translate("+-100*p.center.x+"%,"+-100*p.center.y+"%)translate("+(tr.x*r+r)+"px,"+(-tr.y*o+o)+"px)",y.parentNode!==l&&l.appendChild(y),p.onAfterRender(e,_,g));let v={distanceToCameraSquared:u(g,p)};a.objects.set(p,v)}for(let m=0,y=p.children.length;m<y;m++)c(p.children[m],_,g)}function u(p,_){return Sf.setFromMatrixPosition(p.matrixWorld),Ef.setFromMatrixPosition(_.matrixWorld),Sf.distanceToSquared(Ef)}function d(p){let _=[];return p.traverseVisible(function(g){g.isCSS2DObject&&_.push(g)}),_}function f(p){let _=d(p).sort(function(m,y){if(m.renderOrder!==y.renderOrder)return y.renderOrder-m.renderOrder;let v=a.objects.get(m).distanceToCameraSquared,x=a.objects.get(y).distanceToCameraSquared;return v-x}),g=_.length;for(let m=0,y=_.length;m<y;m++)_[m].element.style.zIndex=g-m}}};function Oh(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ie,h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Tf(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[c].length;++_)f.push(o[c][_][d]);let p=Tf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function Tf(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Ae(o,e,n),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let _=c.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var Jr=[{name:"Blau",value:"#7aa2f7"},{name:"T\xFCrkis",value:"#73daca"},{name:"Gr\xFCn",value:"#9ece6a"},{name:"Gelb",value:"#e0af68"},{name:"Orange",value:"#ff9e64"},{name:"Rot",value:"#f7768e"},{name:"Violett",value:"#bb9af7"},{name:"Cyan",value:"#7dcfff"},{name:"Rosa",value:"#f48fc7"},{name:"Braun",value:"#c49a6c"},{name:"Grau",value:"#8a90a2"},{name:"Hell",value:"#d8dce8"}],gv="#7aa2f7",Fh=0;function je(s="id"){Fh=(Fh+1)%1e6;let t=Math.random().toString(36).slice(2,7);return`${s}_${Date.now().toString(36)}${t}${Fh.toString(36)}`}var Wa=s=>JSON.parse(JSON.stringify(s)),zh=[{id:"living",label:"Wohnzimmer"},{id:"bedroom",label:"Schlafzimmer"},{id:"kitchen",label:"K\xFCche"},{id:"tables",label:"Tische"},{id:"cupboards",label:"Schr\xE4nke"},{id:"office",label:"B\xFCro"},{id:"bath",label:"Bad"},{id:"decor",label:"Dekoration"},{id:"light",label:"Lampen"},{id:"opening",label:"Fenster & T\xFCren"},{id:"sensor",label:"Sensoren & Ger\xE4te"}],ni=[{type:"sofa",kind:"furniture",cats:["living"],label:"Sofa",w:2.2,d:.95,h:.85,color:"#5b6577"},{type:"sofa_l",kind:"furniture",cats:["living"],label:"L-Couch rechts",w:2.7,d:1.9,h:.85,color:"#5b6577"},{type:"sofa_l_left",kind:"furniture",cats:["living"],label:"L-Couch links",w:2.7,d:1.9,h:.85,color:"#5b6577"},{type:"armchair",kind:"furniture",cats:["living"],label:"Sessel",w:.9,d:.9,h:.85,color:"#5b6577"},{type:"tv",kind:"furniture",cats:["living","bedroom"],label:"Fernseher",w:1.45,d:.06,h:.84,z:.55,color:"#1a1b26",screen:!0},{type:"aquarium",kind:"furniture",cats:["living","decor"],label:"Aquarium",w:1,d:.4,h:1.25,color:"#3b4261"},{type:"dartboard",kind:"furniture",cats:["living","decor"],label:"Dartscheibe",w:.45,d:.05,h:.45,z:1.5,color:"#1a1b26"},{type:"dog_bed",kind:"furniture",cats:["living","bedroom"],label:"Hundek\xF6rbchen",w:.8,d:.6,h:.22,color:"#c49a6c"},{type:"piano",kind:"furniture",cats:["living"],label:"Klavier",w:1.5,d:.6,h:1.25,color:"#1a1b26"},{type:"radiator",kind:"furniture",cats:["living","bedroom","bath","sensor"],label:"Heizk\xF6rper",w:1,d:.1,h:.6,z:.15,color:"#e8ebf3",glow:"#ff9e64"},{type:"window_sill",kind:"furniture",cats:["opening","living"],label:"Fensterbank",w:1.4,d:.25,h:.03,z:.88,color:"#d8dce8"},{type:"rug",kind:"furniture",cats:["living","bedroom","decor"],label:"Teppich",w:2,d:1.4,h:.01,color:"#bb9af7"},{type:"bed",kind:"furniture",cats:["bedroom"],label:"Doppelbett",w:1.8,d:2.1,h:.9,color:"#8a90a2"},{type:"bed_single",kind:"furniture",cats:["bedroom"],label:"Einzelbett",w:1,d:2.1,h:.9,color:"#8a90a2"},{type:"nightstand",kind:"furniture",cats:["bedroom","cupboards"],label:"Nachttisch",w:.45,d:.4,h:.5,color:"#c49a6c"},{type:"dresser",kind:"furniture",cats:["bedroom","cupboards"],label:"Kommode",w:1,d:.45,h:.85,color:"#d8dce8"},{type:"wardrobe",kind:"furniture",cats:["bedroom","cupboards"],label:"Kleiderschrank",w:2,d:.6,h:2.2,color:"#d8dce8"},{type:"wall_mirror",kind:"furniture",cats:["bedroom","bath","decor"],label:"Wandspiegel",w:.6,d:.03,h:1,z:.9,color:"#c0caf5"},{type:"kitchen",kind:"furniture",cats:["kitchen"],label:"K\xFCchenzeile",w:2.4,d:.6,h:.9,color:"#d8dce8"},{type:"kitchen_wall",kind:"furniture",cats:["kitchen","cupboards"],label:"H\xE4ngeschrank",w:1.2,d:.35,h:.7,z:1.45,color:"#d8dce8"},{type:"fridge",kind:"furniture",cats:["kitchen"],label:"K\xFChlschrank",w:.6,d:.65,h:1.85,color:"#d8dce8"},{type:"gas_grill",kind:"furniture",cats:["kitchen"],label:"Gasgrill",w:1.25,d:.55,h:1.15,color:"#1f2335"},{type:"table",kind:"furniture",cats:["tables","kitchen"],label:"Esstisch",w:1.6,d:.9,h:.75,color:"#c49a6c"},{type:"round_table",kind:"furniture",cats:["tables","kitchen"],label:"Runder Tisch",w:1.1,d:1.1,h:.75,color:"#c49a6c"},{type:"coffee_table",kind:"furniture",cats:["tables","living"],label:"Couchtisch",w:1.1,d:.6,h:.42,color:"#c49a6c"},{type:"side_table",kind:"furniture",cats:["tables","living","bedroom"],label:"Beistelltisch",w:.45,d:.45,h:.55,color:"#c49a6c"},{type:"desk",kind:"furniture",cats:["tables","office"],label:"Schreibtisch",w:1.4,d:.7,h:.75,color:"#d8dce8"},{type:"chair",kind:"furniture",cats:["tables","kitchen"],label:"Stuhl",w:.45,d:.5,h:.9,color:"#c49a6c"},{type:"shelf",kind:"furniture",cats:["cupboards","living","office"],label:"Regal",w:.8,d:.35,h:1.8,color:"#c49a6c"},{type:"sideboard",kind:"furniture",cats:["cupboards","living"],label:"Lowboard",w:1.8,d:.4,h:.5,color:"#5b6577"},{type:"box",kind:"furniture",cats:["cupboards"],label:"Quader",w:.6,d:.6,h:.6,color:"#8a90a2"},{type:"wall_shelf",kind:"furniture",cats:["cupboards","living","office","decor"],label:"Wandregal (Brett)",w:1.1,d:.26,h:.05,z:1.2,color:"#d8dce8"},{type:"office_chair",kind:"furniture",cats:["office"],label:"B\xFCrostuhl",w:.62,d:.62,h:1.15,color:"#1f2335"},{type:"monitor",kind:"furniture",cats:["office"],label:"Bildschirm",w:.62,d:.2,h:.48,z:.75,color:"#1a1b26",screen:!0},{type:"printer3d",kind:"furniture",cats:["office"],label:"3D-Drucker",w:.45,d:.45,h:.5,z:.75,color:"#2a2f45"},{type:"bathtub",kind:"furniture",cats:["bath"],label:"Badewanne",w:1.7,d:.75,h:.58,color:"#ffffff"},{type:"shower",kind:"furniture",cats:["bath"],label:"Dusche",w:.9,d:.9,h:2,color:"#7dcfff"},{type:"toilet",kind:"furniture",cats:["bath"],label:"WC",w:.38,d:.6,h:.8,color:"#ffffff"},{type:"sink",kind:"furniture",cats:["bath"],label:"Waschbecken",w:.6,d:.45,h:.85,color:"#ffffff"},{type:"washer",kind:"furniture",cats:["bath"],label:"Waschmaschine",w:.6,d:.6,h:.85,color:"#ffffff"},{type:"towel_radiator",kind:"furniture",cats:["bath"],label:"Badheizk\xF6rper",w:.5,d:.06,h:1.2,z:.2,color:"#e8ebf3",glow:"#ff9e64"},{type:"plant",kind:"furniture",cats:["decor","living"],label:"Zimmerpflanze",w:.45,d:.45,h:1.2,color:"#9ece6a"},{type:"dragon_tree",kind:"furniture",cats:["decor","living"],label:"Drachenbaum",w:.6,d:.6,h:1.8,color:"#9ece6a"},{type:"monstera",kind:"furniture",cats:["decor","living"],label:"Monstera",w:.8,d:.8,h:1.1,color:"#73b86a"},{type:"palm",kind:"furniture",cats:["decor","living"],label:"Palme",w:.9,d:.9,h:1.7,color:"#9ece6a"},{type:"snake_plant",kind:"furniture",cats:["decor","bath","bedroom"],label:"Bogenhanf",w:.35,d:.35,h:.8,color:"#7fb55c"},{type:"cactus",kind:"furniture",cats:["decor","office"],label:"Kaktus",w:.3,d:.3,h:.7,color:"#6fae5f"},{type:"table_plant",kind:"furniture",cats:["decor","kitchen","office"],label:"Tischpflanze",w:.2,d:.2,h:.3,z:.75,color:"#9ece6a"},{type:"vase",kind:"furniture",cats:["decor"],label:"Vase",w:.18,d:.18,h:.4,z:.75,color:"#bb9af7"},{type:"picture",kind:"furniture",cats:["decor","living","bedroom"],label:"Wandbild",w:.8,d:.03,h:.6,z:1.3,color:"#7aa2f7"},{type:"solar",kind:"furniture",cats:["sensor","decor"],label:"Solarpanel",w:1.75,d:1.13,h:.04,z:0,color:"#1e3a6e",tilt:30},{type:"echo_dot3",kind:"furniture",cats:["sensor","living","bedroom","kitchen","office"],label:"Echo Dot (3. Gen)",w:.1,d:.1,h:.043,z:.75,color:"#3b4261",glow:"#2ac3de"},{type:"echo_dot4",kind:"furniture",cats:["sensor","living","bedroom","kitchen","office"],label:"Echo Dot (4./5. Gen)",w:.1,d:.1,h:.09,z:.75,color:"#3b4261",glow:"#2ac3de"},{type:"echo4",kind:"furniture",cats:["sensor","living","kitchen"],label:"Echo (4. Gen)",w:.144,d:.144,h:.133,z:.75,color:"#3b4261",glow:"#2ac3de"},{type:"echo_studio",kind:"furniture",cats:["sensor","living"],label:"Echo Studio",w:.175,d:.175,h:.206,z:.5,color:"#3b4261",glow:"#2ac3de"},{type:"ceiling",kind:"light",cats:["light"],label:"Deckenleuchte",w:.45,d:.45,h:.08,z:null,color:"#d8dce8"},{type:"pendant",kind:"light",cats:["light"],label:"Pendelleuchte",w:.35,d:.35,h:.25,z:1.6,color:"#d8dce8"},{type:"spot",kind:"light",cats:["light"],label:"Spot",w:.1,d:.1,h:.05,z:null,color:"#d8dce8"},{type:"floor_lamp",kind:"light",cats:["light"],label:"Stehlampe",w:.35,d:.35,h:1.6,z:0,color:"#d8dce8"},{type:"table_lamp",kind:"light",cats:["light"],label:"Tischlampe",w:.25,d:.25,h:.45,z:.75,color:"#d8dce8"},{type:"strip",kind:"light",cats:["light"],label:"LED-Strip",w:2,d:.03,h:.02,z:.05,color:"#d8dce8"},{type:"chain",kind:"light",cats:["light","decor"],label:"LED-Lichterkette",w:2,d:1,h:.03,z:2.2,color:"#d8dce8"},{type:"bulb",kind:"light",cats:["light"],label:"Hue Bloom / Akzent",w:.15,d:.15,h:.15,z:0,color:"#d8dce8"},{type:"window",kind:"window",cats:["opening"],label:"Fenster",w:1.2,d:.12,h:1.3,z:.9,color:"#7dcfff"},{type:"window_tall",kind:"window",cats:["opening"],label:"Balkont\xFCr",w:.9,d:.12,h:2.1,z:0,color:"#7dcfff"},{type:"door",kind:"door",cats:["opening"],label:"Innent\xFCr",w:.9,d:.12,h:2.05,z:0,color:"#c49a6c"},{type:"passage",kind:"door",cats:["opening"],label:"Durchgang",w:.9,d:.12,h:2.05,z:0,color:"#8a90a2"},{type:"front_door",kind:"door",cats:["opening"],label:"Haust\xFCr",w:1,d:.12,h:2.1,z:0,color:"#c49a6c"},{type:"patio_door",kind:"door",cats:["opening"],label:"Terrassent\xFCr",w:1,d:.12,h:2.15,z:0,color:"#7dcfff"},{type:"presence",kind:"sensor",cats:["sensor"],label:"Pr\xE4senzsensor",w:.12,d:.12,h:.08,z:2,color:"#73daca",show:"person"},{type:"motion",kind:"sensor",cats:["sensor"],label:"Bewegungsmelder",w:.08,d:.08,h:.08,z:2,color:"#73daca",show:"person"},{type:"climate",kind:"sensor",cats:["sensor"],label:"Temperatur",w:.08,d:.08,h:.08,z:1.5,color:"#ff9e64",show:"value"},{type:"device",kind:"sensor",cats:["sensor"],label:"Ger\xE4t / Schalter",w:.15,d:.15,h:.15,z:.3,color:"#bb9af7",show:"dot"}],Xe=s=>ni.find(t=>t.type===s)||ni.find(t=>t.type==="box"),jr={furniture:["media_player","remote","switch","light","climate","fan","vacuum","cover","sensor","binary_sensor"],light:["light","switch","input_boolean"],window:["binary_sensor","cover","input_boolean"],door:["binary_sensor","lock","cover","input_boolean"],sensor:["binary_sensor","sensor","switch","climate","fan","input_boolean","device_tracker","person"],room:["binary_sensor","input_boolean"],cover:["cover"]},Af=new Set(["front_door","patio_door"]);function ii(s="Erdgeschoss",t=0){return{id:je("floor"),name:s,elevation:t,wall_height:2.5,wall_thickness:.12,rooms:[],items:[],background:null}}function Qr(s="Wohnung"){return{id:je("plan"),name:s,schema:1,floors:[ii()],settings:{grid:.1,theme:"neon",colored_floors:!1,outlines:"subtle"}}}var Kr=[{id:"room",label:"Raum"},{id:"terrace",label:"Terrasse",outdoor:!0,floor:"#a07850"},{id:"balcony",label:"Balkon",outdoor:!0,floor:"#8a90a2",railing:!0},{id:"garden",label:"Garten / Rasen",outdoor:!0,floor:"#5f8f4e"}],Qe=s=>Kr.find(t=>t.id===s?.kind)||Kr[0],to=s=>!!Qe(s).outdoor;function $h(s,t="Raum",e=null){return{id:je("room"),name:t,points:s,color:e||Jr[Math.floor(Math.random()*8)].value,area_id:null,presence:null,cover:null,kind:"room"}}function Bn(s,t,e,n){let i=Xe(s),r=i.z??0;i.z===null&&(r=Math.max(0,(n?.wall_height??2.5)-i.h-.01));let o={id:je("item"),kind:i.kind,type:i.type,name:i.label,x:t,y:e,w:i.w,d:i.d,h:i.h,z:r,rot:0,color:i.color,entity:null};return i.kind==="window"&&Object.assign(o,{open_style:i.type==="window_tall"?"swing":"tilt",hinge:"left",invert:!1,cover:null}),i.kind==="door"&&Object.assign(o,{hinge:"left",invert:!1}),i.kind==="light"&&(o.glow="#ffd9a0"),i.type==="chain"&&(o.pts=[[-1,-.5],[1,-.5],[1,.5]]),i.tilt!==void 0&&(o.tilt=i.tilt),i.kind==="sensor"&&(o.show=i.show||"dot"),o}function si(s){let t=s||Qr();t.schema=1,t.settings={grid:.1,theme:"neon",colored_floors:!1,outlines:"subtle",...t.settings||{}},(!Array.isArray(t.floors)||!t.floors.length)&&(t.floors=[ii()]);for(let e of t.floors){e.id||=je("floor"),e.name??="Etage",e.elevation=Zr(e.elevation,0),e.wall_height=Zr(e.wall_height,2.5),e.wall_thickness=Zr(e.wall_thickness,.12),e.rooms=Array.isArray(e.rooms)?e.rooms.filter(n=>Array.isArray(n.points)&&n.points.length>=3):[],e.items=Array.isArray(e.items)?e.items:[];for(let n of e.rooms)n.id||=je("room"),n.name??="Raum",n.color||=gv,Kr.some(i=>i.id===n.kind)||(n.kind="room");for(let n of e.items){let i=Xe(n.type);n.id||=je("item"),n.kind||=i.kind;for(let r of["x","y","w","d","h","z","rot"])n[r]=Zr(n[r],r==="z"?i.z??0:i[r]??0);n.color||=i.color,n.type==="chain"&&!(Array.isArray(n.pts)&&n.pts.length>=2)&&(n.pts=[[-n.w/2,0],[n.w/2,0]]),i.tilt!==void 0&&(n.tilt=Zr(n.tilt,i.tilt))}}return t}function Rf(s){let t=s.rot*Math.PI/180,e=Math.cos(t),n=Math.sin(t);return(s.pts||[]).map(([i,r])=>[s.x+i*e-r*n,s.y+i*n+r*e])}function Xa(s){if(!s.pts?.length)return;let t=s.pts.map(o=>o[0]),e=s.pts.map(o=>o[1]),n=(Math.min(...t)+Math.max(...t))/2,i=(Math.min(...e)+Math.max(...e))/2;s.pts=s.pts.map(([o,a])=>[pt(o-n),pt(a-i)]);let r=s.rot*Math.PI/180;s.x=pt(s.x+n*Math.cos(r)-i*Math.sin(r)),s.y=pt(s.y+n*Math.sin(r)+i*Math.cos(r)),s.w=pt(Math.max(.05,Math.max(...t)-Math.min(...t))),s.d=pt(Math.max(.05,Math.max(...e)-Math.min(...e)))}function Cf(s){let t=0,e=s.pts||[];for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}var Zr=(s,t)=>typeof s=="number"&&Number.isFinite(s)?s:t;function ts(s){let t=0;for(let e=0;e<s.length;e++){let[n,i]=s[e],[r,o]=s[(e+1)%s.length];t+=n*o-r*i}return t/2}function mn(s){let t=ts(s);if(Math.abs(t)<1e-9){let i=s.reduce((r,o)=>[r[0]+o[0],r[1]+o[1]],[0,0]);return[i[0]/s.length,i[1]/s.length]}let e=0,n=0;for(let i=0;i<s.length;i++){let[r,o]=s[i],[a,l]=s[(i+1)%s.length],h=r*l-a*o;e+=(r+a)*h,n+=(o+l)*h}return[e/(6*t),n/(6*t)]}function Be([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[o,a]=e[i],[l,h]=e[r];a>t!=h>t&&s<(l-o)*(t-a)/(h-a)+o&&(n=!n)}return n}function er(s,t){let e=null,n=1/0;for(let i of s.rooms)if(Be(t,i.points)){let r=Math.abs(ts(i.points));r<n&&(e=i,n=r)}return e}function es(s,t,e){let n=e[0]-t[0],i=e[1]-t[1],r=n*n+i*i||1e-12,o=((s[0]-t[0])*n+(s[1]-t[1])*i)/r;o=Math.max(0,Math.min(1,o));let a=[t[0]+o*n,t[1]+o*i];return{point:a,t:o,dist:Math.hypot(s[0]-a[0],s[1]-a[1]),angle:Math.atan2(i,n)*180/Math.PI}}function Pf(s){let t=new Map;for(let e of s){let n=e.points;for(let i=0;i<n.length;i++){let r=n[i],o=n[(i+1)%n.length],a=o[0]-r[0],l=o[1]-r[1],h=Math.hypot(a,l);if(h<.02)continue;a/=h,l/=h,(l<-1e-9||Math.abs(l)<1e-9&&a<0)&&(a=-a,l=-l);let c=a*r[1]-l*r[0],u=`${Math.round(Math.atan2(l,a)*1e3)}|${Math.round(c*100)}`,d=r[0]*a+r[1]*l,f=o[0]*a+o[1]*l;t.has(u)||t.set(u,{dir:[a,l],offset:c,spans:[]}),t.get(u).spans.push([Math.min(d,f),Math.max(d,f)])}}return t}function Bh(s){let t=[...s].sort((n,i)=>n[0]-i[0]),e=[];for(let n of t){let i=e[e.length-1];i&&n[0]<=i[1]+.01?i[1]=Math.max(i[1],n[1]):e.push([...n])}return e}var If=(s,t,[e,n])=>{let i=[-s[1],s[0]];return{a:[e*s[0]+t*i[0],e*s[1]+t*i[1]],b:[n*s[0]+t*i[0],n*s[1]+t*i[1]],dir:s}};function nr(s){let t=Pf(s.rooms.filter(n=>!to(n))),e=[];for(let{dir:n,offset:i,spans:r}of t.values())for(let o of Bh(r))e.push(If(n,i,o));return e}function qa(s){let t=s.rooms.filter(o=>Qe(o).railing);if(!t.length)return[];let e=nr(s),n=(s.wall_thickness||.12)/2,i=n+.3,r=[];for(let{dir:o,offset:a,spans:l}of Pf(t).values())for(let h of Bh(l)){let c=If(o,a,h),u=h[1]-h[0],d=[];for(let _ of e){if(Math.abs(o[0]*_.dir[1]-o[1]*_.dir[0])>.05)continue;let m=[-o[1],o[0]];if(Math.abs((_.a[0]-c.a[0])*m[0]+(_.a[1]-c.a[1])*m[1])>i)continue;let v=(_.a[0]-c.a[0])*o[0]+(_.a[1]-c.a[1])*o[1],x=(_.b[0]-c.a[0])*o[0]+(_.b[1]-c.a[1])*o[1],R=Math.max(0,Math.min(v,x)-.02),E=Math.min(u,Math.max(v,x)+.02);E>R&&d.push([R,E])}let f=0,p=[];for(let[_,g]of Bh(d))_>f+.05&&p.push([f,_]),f=Math.max(f,g);u>f+.05&&p.push([f,u]);for(let[_,g]of p){let m=v=>[c.a[0]+o[0]*v,c.a[1]+o[1]*v],y=v=>{let x=1/0;for(let R of e)x=Math.min(x,es(v,R.a,R.b).dist);return x<n?n-x:0};_+=y(m(_)),g-=y(m(g)),g-_>.05&&r.push({a:m(_),b:m(g),dir:o})}}return r}function Lf(s,t,e){let n=[],i=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]),r=Math.atan2(s.dir[1],s.dir[0]);for(let o of t){if(o.kind!=="window"&&o.kind!=="door")continue;let a=es([o.x,o.y],s.a,s.b);if(a.dist>Math.max(e,.08)+.02)continue;let l=o.rot*Math.PI/180;if(Math.abs(Math.sin(l-r))>.25)continue;let h=a.t*i,c=Math.max(0,h-o.w/2),u=Math.min(i,h+o.w/2);u-c<.05||n.push({s:c,e:u,z0:o.z,z1:o.z+o.h,item:o})}return n.sort((o,a)=>o.s-a.s)}function Vh(s,t){let e=Math.max(s.wall_thickness??.12,.08)+.02;return s.rooms.filter(n=>n.points.some((i,r)=>es([t.x,t.y],i,n.points[(r+1)%n.points.length]).dist<=e))}function Ya(s,t){return t.kind!=="window"?null:t.cover?t.cover:Vh(s,t).find(e=>e.cover)?.cover||null}function kf(s,t,e=.4){let n=null;for(let i of nr(s)){let r=es(t,i.a,i.b);r.dist<=e&&(!n||r.dist<n.dist)&&(n={...r,wall:i})}return n}function _v(s){let t=1/0,e=1/0,n=-1/0,i=-1/0,r=(o,a)=>{t=Math.min(t,o),e=Math.min(e,a),n=Math.max(n,o),i=Math.max(i,a)};for(let o of s.rooms)for(let[a,l]of o.points)r(a,l);for(let o of s.items){let a=Math.hypot(o.w,o.d)/2;r(o.x-a,o.y-a),r(o.x+a,o.y+a)}if(s.background?.url&&s.background.width&&s.background.scale){let o=s.background;r(o.x||0,o.y||0),r((o.x||0)+o.width/o.scale,(o.y||0)+o.height/o.scale)}return Number.isFinite(t)?{minX:t,minY:e,maxX:n,maxY:i}:{minX:0,minY:0,maxX:8,maxY:6}}function eo(s){if(!s.rooms.length)return _v(s);let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let o of s.rooms)for(let[a,l]of o.points)t=Math.min(t,a),e=Math.min(e,l),n=Math.max(n,a),i=Math.max(i,l);let r=1.5;for(let o of s.items){if(o.x<t-r||o.x>n+r||o.y<e-r||o.y>i+r)continue;let a=Math.hypot(o.w,o.d)/2;t=Math.min(t,o.x-a),e=Math.min(e,o.y-a),n=Math.max(n,o.x+a),i=Math.max(i,o.y+a)}return{minX:t,minY:e,maxX:n,maxY:i}}function Df(s){let t=s.rot*Math.PI/180,e=Math.cos(t),n=Math.sin(t),i=s.w/2,r=s.d/2;return[[-i,-r],[i,-r],[i,r],[-i,r]].map(([o,a])=>[s.x+o*e-a*n,s.y+o*n+a*e])}var ri=(s,t)=>t>0?Math.round(s/t)*t:s,pt=(s,t=3)=>Math.round(s*10**t)/10**t;var Ee=s=>(s||"").split(".")[0],xv=new Set(["off","unavailable","unknown","standby","closed","locked","not_home","away","idle_off"]);function ns(s,t){return t&&s?.states?s.states[t]:void 0}function no(s,t,e=!0){let n=ns(s,t);if(!n)return!1;if(!e)return me(s,t);let i=Ee(t);if(i==="media_player")return n.state==="playing";if(i==="climate"){let r=n.attributes?.hvac_action;return r?r==="heating":n.state==="heat"}return me(s,t)}function me(s,t){let e=ns(s,t);if(!e)return!1;let n=Ee(t),i=e.state;switch(n){case"media_player":return!["off","standby","unavailable","unknown"].includes(i);case"cover":return i==="open"||i==="opening"||(e.attributes?.current_position??0)>0;case"lock":return i==="unlocked"||i==="open"||i==="opening";case"person":case"device_tracker":return i==="home";case"climate":return i!=="off"&&i!=="unavailable";case"vacuum":return i==="cleaning"||i==="returning";case"sensor":return!xv.has(i);default:return i==="on"||i==="open"}}function Za(s,t){let e=ns(s,t);if(!e)return 0;let n=e.attributes?.current_position;return typeof n=="number"?Math.max(0,Math.min(1,1-n/100)):e.state==="closed"||e.state==="closing"?1:0}var Mi=(s,t)=>{let e=ns(s,t);return!!t&&(!e||e.state==="unavailable")};function wi(s,t){return ns(s,t)?.attributes?.friendly_name||t||""}function Pn(s,t){let e=ns(s,t);if(!e)return"\u2013";if(s.formatEntityState)try{return s.formatEntityState(e)}catch{}let n=e.attributes?.unit_of_measurement;return n?`${e.state} ${n}`:e.state}function yv(s,t){t/=100;let e=n=>{let i=(n+s/60)%6;return 1-t*Math.max(0,Math.min(i,4-i,1))};return[e(5),e(3),e(1)]}function Uf(s){let t=s/100,e,n,i;t<=66?(e=255,n=99.47*Math.log(t)-161.12,i=t<=19?0:138.52*Math.log(t-10)-305.04):(e=329.7*(t-60)**-.1332,n=288.12*(t-60)**-.0755,i=255);let r=o=>Math.max(0,Math.min(255,o))/255;return[r(e),r(n),r(i)]}function Hh(s){let t=(s||"#ffffff").replace("#",""),e=t.length===3?t.split("").map(n=>n+n).join(""):t.padEnd(6,"0");return[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255]}var ir=([s,t,e],n=1)=>`rgba(${Math.round(s*255)},${Math.round(t*255)},${Math.round(e*255)},${n})`;function In(s,t,e="#ffd9a0"){let n=ns(s,t);if(!n)return{on:!1,rgb:Hh(e),level:0};let i=me(s,t),r=n.attributes||{},o=null;Array.isArray(r.rgb_color)?o=r.rgb_color.map(l=>l/255):Array.isArray(r.hs_color)?o=yv(r.hs_color[0],r.hs_color[1]):r.color_temp_kelvin?o=Uf(r.color_temp_kelvin):r.color_temp&&(o=Uf(1e6/r.color_temp)),o||(o=Hh(e));let a=i?typeof r.brightness=="number"?Math.max(.08,r.brightness/255):1:0;return{on:i,rgb:o,level:a}}var vv=new Set(["light","switch","fan","input_boolean","media_player","remote","cover","automation","siren","humidifier"]);function Ka(s){return vv.has(Ee(s))||["scene","script","button","input_button"].includes(Ee(s))}async function Ja(s,t){let e=Ee(t);return e==="scene"||e==="script"?s.callService(e,"turn_on",{entity_id:t}):e==="button"||e==="input_button"?s.callService(e,"press",{entity_id:t}):e==="lock"?s.callService("lock",me(s,t)?"lock":"unlock",{entity_id:t}):s.callService("homeassistant","toggle",{entity_id:t})}function tn(s,t){s.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function Nf(s,t){let e=s?.entities?.[t];return e?e.area_id?e.area_id:e.device_id&&s.devices?.[e.device_id]?.area_id||null:null}function ja(s,t,e){return!s?.states||!t?[]:Object.keys(s.states).filter(n=>(!e||e.includes(Ee(n)))&&Nf(s,n)===t&&!s.entities?.[n]?.hidden)}function Of(s){return Object.values(s?.areas||{}).sort((t,e)=>(t.name||"").localeCompare(e.name||""))}var Me={list:s=>s.callWS({type:"plan3d/list"}),get:(s,t)=>s.callWS({type:"plan3d/get",plan_id:t}).then(e=>e.plan),save:(s,t)=>s.callWS({type:"plan3d/save",plan:t}).then(e=>e.plan),remove:(s,t)=>s.callWS({type:"plan3d/delete",plan_id:t}),upload:(s,t,e)=>s.callWS({type:"plan3d/upload",filename:t,data:e}).then(n=>n.url),subscribe:(s,t)=>s.connection.subscribeMessage(t,{type:"plan3d/subscribe"})};var Ue=Math.PI/180,Ff=s=>s.type==="strip"||s.type==="chain",bv=14,qe=s=>new Et(s),Mv=.42,wv=.2;function sr(s){return s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= ${Mv.toFixed(2)};
      reflectedLight.directSpecular *= ${wv.toFixed(2)};`)},s.customProgramCacheKey=()=>"p3d-damped",s}var gn=(s,t,e)=>new Et(s).lerp(new Et(t),e);function Z(s,t,e,n=0,i=0,r=0){let o=new Ke(Math.max(s,.002),Math.max(t,.002),Math.max(e,.002));return o.translate(n,i,r),o}function Ft(s,t,e,n=0,i=0,r=0,o=20,a=!1){let l=new Hs(s,t,Math.max(e,.002),o,1,a);return l.translate(n,i,r),l}function Bf(s){let t=s.filter(Boolean).map(e=>e.index?e.toNonIndexed():e);for(let e of t)for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);return t.length?Oh(t,!1):null}function Sv(s){let t=new dn;s.updateMatrixWorld(!0);let e=new dn;return s.traverse(n=>{!n.isMesh||!n.geometry||n.userData.noBox||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.union(e.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld)))}),t}var io=null;function Ev(){if(io)return io;let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d"),e=t.createRadialGradient(128,128,8,128,128,190);return e.addColorStop(0,"#ffffff"),e.addColorStop(.65,"#c9ccd6"),e.addColorStop(1,"#868b9b"),t.fillStyle=e,t.fillRect(0,0,256,256),io=new ei(s),io.colorSpace=be,io}var Gh={};function Tv(s){if(Gh[s])return Gh[s];let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=7,i=()=>(n=n*16807%2147483647)/2147483647;if(s==="terrace"){let a=36.57142857142857;for(let l=0;l<14;l++){let h=l*a,c=-i()*300;for(;c<512;){let u=180+i()*200,d=175+Math.round(i()*50);e.fillStyle=`rgb(${d},${d},${d})`,e.fillRect(c,h,u,a),e.strokeStyle="rgba(0,0,0,0.12)",e.lineWidth=1;for(let f=0;f<4;f++){let p=h+3+i()*(a-6);e.beginPath(),e.moveTo(c,p),e.bezierCurveTo(c+u*.3,p+i()*3-1.5,c+u*.7,p+i()*3-1.5,c+u,p),e.stroke()}e.fillStyle="rgba(0,0,0,0.55)",e.fillRect(c+u-1.5,h,1.5,a),c+=u}e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(0,h+a-2.5,512,2.5)}}else if(s==="garden"){e.fillStyle="#c8c8c8",e.fillRect(0,0,512,512);for(let o=0;o<9e3;o++){let a=150+Math.round(i()*105);e.fillStyle=`rgba(${a},${a},${a},0.8)`,e.fillRect(i()*512,i()*512,1.5,3+i()*4)}}else{e.fillStyle="#d4d4d4",e.fillRect(0,0,512,512);let o=128;for(let a=0;a<512;a+=o)for(let l=0;l<512;l+=o){let h=190+Math.round(i()*40);e.fillStyle=`rgb(${h},${h},${h})`,e.fillRect(a+2,l+2,o-4,o-4)}}let r=new ei(t);return r.colorSpace=be,r.wrapS=r.wrapT=Us,r.anisotropy=4,Gh[s]=r,r}var rr=null;function Av(){if(rr)return rr;let s=2048,t=1024,e=document.createElement("canvas");e.width=s,e.height=t;let n=e.getContext("2d"),i=11,r=()=>(i=i*16807%2147483647)/2147483647,o=n.createLinearGradient(0,0,0,t);o.addColorStop(0,"#03050b"),o.addColorStop(.45,"#080d1c"),o.addColorStop(.62,"#0d1328"),o.addColorStop(1,"#04060c"),n.fillStyle=o,n.fillRect(0,0,s,t),n.globalCompositeOperation="lighter";let a=[[.18,.42,420,"120,70,200",.22],[.3,.36,300,"46,196,176",.12],[.62,.5,520,"70,90,220",.18],[.78,.4,360,"200,80,170",.14],[.92,.55,300,"46,150,220",.12],[.48,.6,260,"150,90,230",.1]];for(let[l,h,c,u,d]of a)for(let f of[-s,0,s])for(let p=0;p<5;p++){let _=l*s+f+(r()-.5)*c*.8,g=h*t+(r()-.5)*c*.35,m=c*(.45+r()*.6),y=n.createRadialGradient(_,g,0,_,g,m);y.addColorStop(0,`rgba(${u},${d})`),y.addColorStop(1,`rgba(${u},0)`),n.fillStyle=y,n.fillRect(_-m,g-m,m*2,m*2)}for(let l=0;l<2600;l++)n.fillStyle=`rgba(220,230,255,${.08+r()*.18})`,n.fillRect(r()*s,r()*t,1,1);return n.globalCompositeOperation="source-over",rr=new ei(e),rr.mapping=Ir,rr.colorSpace=be,rr}function Rv(){let s=new ye,t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let[n,i,r]of[[2600,1.2,.55],[700,1.8,.8],[110,2.6,1]]){let o=new Float32Array(n*3),a=new Float32Array(n*3);for(let c=0;c<n;c++){let u=e()*2-1,d=u<-.35?-.35-e()*.3:u,f=e()*Math.PI*2,p=Math.sqrt(1-d*d);o.set([Math.cos(f)*p*300,d*300,Math.sin(f)*p*300],c*3);let _=e(),g=_<.15?[.7,.8,1]:_>.93?[1,.86,.75]:[.92,.95,1],m=r*(.45+e()*.55);a.set([g[0]*m,g[1]*m,g[2]*m],c*3)}let l=new ie;l.setAttribute("position",new Ae(o,3)),l.setAttribute("color",new Ae(a,3));let h=new Or({size:i,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1});s.add(new ya(l,h))}return s.renderOrder=-2,s}function Cv(s){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d"),i=n.createRadialGradient(1024/2,1024/2,0,1024/2,1024/2,1024/2);i.addColorStop(0,"rgba(18,26,42,0.96)"),i.addColorStop(.55,"rgba(14,20,34,0.85)"),i.addColorStop(1,"rgba(10,14,26,0)"),n.fillStyle=i,n.fillRect(0,0,1024,1024);let r=1024/s;n.save(),n.beginPath(),n.arc(1024/2,1024/2,1024/2,0,Math.PI*2),n.clip(),n.strokeStyle="rgba(90,120,190,0.2)",n.lineWidth=1;for(let l=1024/2%r;l<1024;l+=r)n.beginPath(),n.moveTo(l,0),n.lineTo(l,1024),n.moveTo(0,l),n.lineTo(1024,l),n.stroke();n.restore(),n.globalCompositeOperation="destination-in";let o=n.createRadialGradient(1024/2,1024/2,1024*.12,1024/2,1024/2,1024*.46);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,1024,1024);let a=new ei(e);return a.colorSpace=be,a.anisotropy=4,a.userData.own=!0,a}var so=null;function Pv(){if(so)return so;let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.45)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),so=new ei(s),so.colorSpace=be,so}var is=null;function Iv(){if(is)return is;let s=document.createElement("canvas");s.width=8,s.height=32;let t=s.getContext("2d");return t.fillStyle="#ffffff",t.fillRect(0,0,8,32),t.fillStyle="#9aa0b0",t.fillRect(0,26,8,6),is=new ei(s),is.wrapS=is.wrapT=Us,is.colorSpace=be,is}function zf(s,t,e,n,i){let r=s.attributes.position,o=new Float32Array(r.count*3),a=new Et(t),l=new Et(e),h=new Et,c=i-n||1;for(let u=0;u<r.count;u++){let d=Math.max(0,Math.min(1,(r.getY(u)-n)/c));h.copy(a).lerp(l,d),o[u*3]=h.r,o[u*3+1]=h.g,o[u*3+2]=h.b}return s.setAttribute("color",new Ae(o,3)),s}function He(s,{rx:t=0,ry:e=0,rz:n=0,x:i=0,y:r=0,z:o=0}={}){return n&&s.rotateZ(n*Ue),t&&s.rotateX(t*Ue),e&&s.rotateY(e*Ue),s.translate(i,r,o),s}var ro=(s,t,e=.008)=>new Ke(s,t,e).translate(0,t/2,0),Lv="#a26b50",$f="#8a90a2",kv="#3b2f2a",Vf="#7a5a3c";function Dv(s,t,e,n,i={}){let r={body:[],soft:[],glass:[],screen:null,extra:[],glow:[]},o=(c,u,d="solid")=>r.extra.push({geo:c,color:u,kind:d}),a=(c,u,d=Lv)=>{o(Ft(c,c*.78,u,0,u/2,0,16),d),o(Ft(c*.92,c*.92,.01,0,u-.01,0,16),kv)},l=(c,u,d,f,p,_,g)=>o(He(Ft(c,c,u,0,0,0,32),{rx:90,x:d,y:f,z:p}),_,g),h=(c,u=.05,d=.045)=>{for(let f of[-1,1])for(let p of[-1,1])r.body.push(Z(d,c,d,f*(t/2-u),c/2,p*(e/2-u)))};switch(s){case"sofa":case"armchair":{let c=Math.min(.45,n*.52),u=Math.min(.18,t*.12);r.body.push(Z(t,c,e,0,c/2,0)),r.body.push(Z(t,n,e*.22,0,n/2,-e/2+e*.11));for(let d of[-1,1])r.body.push(Z(u,n*.72,e,d*(t/2-u/2),n*.72/2,0));r.soft.push(Z(t-u*2-.02,.12,e*.74,0,c+.06,e*.1));break}case"solar":{let c=Math.max(0,Math.min(90,i.tilt??30))*Ue,u=.15,d=e*Math.sin(c),f=e*Math.cos(c),p=u+d/2,_=E=>(E.rotateX(c),E.translate(0,p,0),E);r.body.push(_(Z(t,n,e)));let g=n/2+.002,m=Math.max(2,Math.round(t/.17)),y=Math.max(2,Math.round(e/.17)),v=[];for(let E=1;E<m;E++)v.push(Z(.006,.002,e-.04,-t/2+E*t/m,g,0));for(let E=1;E<y;E++)v.push(Z(t-.04,.002,.006,0,g,-e/2+E*e/y));for(let E of v)o(_(E),"#7f93b8");for(let[E,T,P,w]of[[t,.03,0,e/2-.015],[t,.03,0,-e/2+.015],[.03,e,t/2-.015,0],[.03,e,-t/2+.015,0]])o(_(Z(E,n+.008,T,P,0,w)),"#c0caf5");let x=t/2-Math.min(.12,t*.1),R=f/2-.06;for(let E of[-1,1]){o(Z(.035,u+.02,.035,E*x,(u+.02)/2,R),"#8a90a2");let T=u+d-.02;o(Z(.035,Math.max(.03,T),.035,E*x,Math.max(.03,T)/2,-R),"#8a90a2"),o(Z(.03,.03,f-.08,E*x,.015,0),"#8a90a2")}break}case"sofa_l":case"sofa_l_left":{let c=s==="sofa_l_left"?-1:1,u=Math.min(.45,n*.52),d=.18,f=.2,p=Math.min(.95,e*.55,t*.45),_=n*.72;r.body.push(Z(t,u,p,0,u/2,-e/2+p/2)),r.body.push(Z(p,u,e-p,c*(t/2-p/2),u/2,p/2)),r.body.push(Z(t,n,f,0,n/2,-e/2+f/2)),r.body.push(Z(f,n,e-f,c*(t/2-f/2),n/2,f/2)),r.body.push(Z(d,_,p,-c*(t/2-d/2),_/2,-e/2+p/2)),r.body.push(Z(p,_,d,c*(t/2-p/2),_/2,e/2-d/2));let g=-t/2+d+.01,m=t/2-f-.01;r.soft.push(Z(m-g,.12,p-f-.03,c*(g+m)/2,u+.06,-e/2+f+(p-f)/2));let y=-e/2+p+.01,v=e/2-d-.01;r.soft.push(Z(p-f-.03,.12,v-y,c*(t/2-f-(p-f)/2),u+.06,(y+v)/2));let x=n*.36,R=u+.12+x/2;r.soft.push(Z(m-g,x,.14,c*(g+m)/2,R,-e/2+f+.07)),r.soft.push(Z(.14,x,e-f-d-.16,c*(t/2-f-.07),R,(-e/2+f+.14+e/2-d)/2));break}case"piano":{let c=e*.58,u=.72;r.body.push(Z(t,n,c,0,n/2,-e/2+c/2)),r.body.push(Z(t,.1,e-c,0,u-.05,e/2-(e-c)/2)),r.body.push(Z(t,.05,.08,0,u+.12,-e/2+c+.04));for(let y of[-1,1])r.body.push(Z(.05,u-.1,.05,y*(t/2-.06),(u-.1)/2,e/2-.06)),r.body.push(Z(.04,.2,e-c,y*(t/2-.02),u+.05,e/2-(e-c)/2));let d=t-.12,f=e-c-.06,p=-e/2+c+.08+f/2;o(Z(d,.02,f,0,u+.01,p),"#eef0f6");let _=52,g=d/_,m=[1,1,0,1,1,1,0];for(let y=0;y<_-1;y++)m[y%7]&&o(Z(g*.55,.018,f*.6,-d/2+(y+1)*g,u+.028,p-f*.2),"#16161e");o(Z(t*.5,.004,.25,0,u+.45,-e/2+c+.002).rotateX(-.12),"#e0d6c0");break}case"window_sill":r.body.push(Z(t,n,e,0,n/2,0)),r.body.push(Z(t,n*1.4,.02,0,n*1.4/2-n*.4,e/2-.01));break;case"radiator":{let c=e*.28;r.glow.push(Z(t,n,c,0,n/2,e/2-c/2)),r.body.push(Z(t,n,c,0,n/2,-e/2+c/2)),r.soft.push(Z(t,.012,e,0,n-.006,0));let u=Math.max(6,Math.round(t/.05));for(let d=0;d<u;d++)r.soft.push(Z(.006,n-.05,.003,-t/2+(d+.5)*t/u,n/2,e/2+.0015));o(Ft(.018,.018,.08,t/2-.04,n+.04,e/2-.02,10),"#c0caf5"),o(Ft(.026,.026,.06,t/2-.04,n+.11,e/2-.02,14),"#f0f2f8");break}case"towel_radiator":{for(let d of[-1,1])r.body.push(Ft(.016,.016,n,d*(t/2-.016),n/2,0,10));let u=Math.max(6,Math.round(n/.07));for(let d=0;d<u;d++){let f=.04+d*(n-.08)/(u-1)+(d>u/2?.03:0);if(f>n-.03)continue;let p=Ft(.011,.011,t-.016*2,0,0,0,8).rotateZ(Math.PI/2).translate(0,f,0);r.glow.push(p)}o(Ft(.022,.022,.07,t/2-.016,-.035,0,12),"#c0caf5");break}case"wall_shelf":r.body.push(Z(t,n,e,0,n/2,0));break;case"echo_dot3":{let c=Math.min(t,e)/2;r.soft.push(Ft(c,c,n*.82,0,n*.82/2,0,32)),o(Ft(c*.96,c*.96,n*.16,0,n*.82+n*.08,0,32),"#1f2335"),r.glow.push(new Xi(c*.9,.0035,6,40).rotateX(Math.PI/2).translate(0,n+5e-4,0));for(let u of[45,135,225,315])o(Ft(.006,.006,.002,Math.cos(u*Ue)*c*.45,n+.001,Math.sin(u*Ue)*c*.45,10),"#565f89");break}case"echo_dot4":case"echo4":{let c=Math.min(t,e)/2,u=Math.max(0,2*c-n),d=c-u,f=0,p=Math.acos(Math.max(-1,Math.min(1,(u-c)/c)));r.soft.push(new Rn(c,32,20,0,Math.PI*2,f,p).translate(0,d,0));let _=Math.sqrt(Math.max(0,c*c-(c-u)*(c-u)));o(Ft(_,_,.004,0,.002,0,32),"#1f2335");let g=d-c*.7,m=Math.sqrt(Math.max(0,c*c-(g-d)*(g-d)));r.glow.push(new Xi(m*1.005,.0045,6,48).rotateX(Math.PI/2).translate(0,g,0)),r.glow.push(new Wr(_,c*1.05,40).rotateX(-Math.PI/2).translate(0,.0015,0));for(let y of[45,135,225,315])o(Ft(.006,.006,.002,Math.cos(y*Ue)*c*.3,n-.001,Math.sin(y*Ue)*c*.3,10),"#565f89");break}case"echo_studio":{let c=Math.min(t,e)/2;r.soft.push(Ft(c,c,n*.9,0,n*.9/2,0,36)),o(Ft(c,c*.98,n*.1,0,n*.95,0,36),"#1f2335"),r.glow.push(new Xi(c*.92,.004,6,48).rotateX(Math.PI/2).translate(0,n+5e-4,0)),o(He(Z(c*.9,.022,.01),{x:0,y:.03,z:c-.002}),"#16161e");for(let u of[45,135,225,315])o(Ft(.007,.007,.002,Math.cos(u*Ue)*c*.35,n+.001,Math.sin(u*Ue)*c*.35,10),"#565f89");break}case"bed":case"bed_single":{r.body.push(Z(t,.3,e,0,.15,0)),r.soft.push(Z(t-.06,.22,e-.12,0,.41,.04)),r.body.push(Z(t,n,.08,0,n/2,-e/2+.04));let c=s==="bed"?[-t/4,t/4]:[0];for(let u of c)r.soft.push(Z(Math.min(.6,t/c.length-.15),.12,.38,u,.58,-e/2+.33));break}case"table":case"desk":case"coffee_table":r.body.push(Z(t,.04,e,0,n-.02,0)),h(n-.04);break;case"chair":{let c=Math.min(.46,n*.5);r.body.push(Z(t,.05,e*.92,0,c,.02)),r.body.push(Z(t,n-c,.05,0,c+(n-c)/2,-e/2+.025)),h(c-.025,.04,.035);break}case"wardrobe":r.body.push(Z(t,n,e,0,n/2,0)),r.soft.push(Z(.01,n-.1,.006,0,n/2,e/2+.003));break;case"shelf":{r.body.push(Z(.03,n,e,-t/2+.015,n/2,0)),r.body.push(Z(.03,n,e,t/2-.015,n/2,0));let c=Math.max(2,Math.round(n/.38));for(let u=0;u<=c;u++)r.body.push(Z(t-.06,.025,e,0,.0125+u*(n-.025)/c,0));break}case"sideboard":r.body.push(Z(t,n-.08,e,0,.08+(n-.08)/2,0)),h(.08,.06,.03);break;case"tv":r.body.push(Z(t,n,e,0,n/2,0)),r.screen=new On(t-.03,n-.03).translate(0,n/2,e/2+.002);break;case"kitchen":r.body.push(Z(t,n-.04,e,0,(n-.04)/2,0)),r.soft.push(Z(t+.02,.04,e+.02,0,n-.02,.01));break;case"fridge":r.body.push(Z(t,n,e,0,n/2,0)),r.soft.push(Z(.02,.4,.03,t/2-.08,n*.62,e/2+.015));break;case"bathtub":r.body.push(Z(t,n,e,0,n/2,0)),r.glass.push(Z(t-.14,.015,e-.14,0,n-.05,0));break;case"shower":r.body.push(Z(t,.05,e,0,.025,0)),r.glass.push(Z(t,n,.01,0,n/2,e/2-.005)),r.glass.push(Z(.01,n,e,t/2-.005,n/2,0));break;case"toilet":r.body.push(Z(t,.4,e*.66,0,.2,e*.17)),r.body.push(Z(t*.95,Math.max(.1,n-.35),.18,0,.35+(n-.35)/2,-e/2+.09));break;case"sink":r.body.push(Z(t,n-.12,e,0,(n-.12)/2,0)),r.soft.push(Z(t,.12,e,0,n-.06,0));break;case"plant":{let c=Math.min(t,e)/2,u=Math.min(.32,n*.3);a(c*.55,u);let d=n-u,f=new Ws(c,1);f.scale(1,d/(2*c),1),f.translate(0,n-d/2,0),r.soft.push(f);break}case"dragon_tree":{let c=Math.min(t,e)*.3,u=Math.min(.38,n*.22);a(c,u,$f);let d=[[0,0,.97],[.06,.05,.78],[-.06,.04,.62]];for(let[f,p,_]of d){let g=n*_-.22;o(Ft(.024,.032,g-u+.02,f,(g+u)/2,p,8),Vf);for(let m=0;m<14;m++){let y=30+m%3*18;r.soft.push(He(ro(.028,.34),{rz:y,ry:m*(360/14)+_*40,x:f,y:g,z:p}))}}break}case"monstera":{a(Math.min(t,e)*.24,.32);let u=7;for(let d=0;d<u;d++){let f=d*(360/u)+15,p=.32+.25+d*37%5*((n-.32-.35)/5),_=.12+d*13%3*.05,g=f*Ue,m=Math.sin(g)*_,y=Math.cos(g)*_;o(He(Ft(.008,.01,p-.32,0,(p-.32)/2,0,6),{rz:-18,ry:f,y:.32}),"#5f8f4e");let v=Math.min(t,e)*.3,x=new Rn(1,14,6);x.scale(v*.85,v*.08,v),r.soft.push(He(x,{rx:28,ry:f,x:m*1.6,y:p,z:y*1.6}))}break}case"palm":{a(Math.min(t,e)*.22,.38,$f);for(let[u,d,f]of[[0,0,1],[.05,-.04,.85],[-.05,.04,.72]]){let p=(n-.35)*f;o(Ft(.018,.026,p-.38,u,(p+.38)/2,d,8),Vf);for(let _=0;_<8;_++){let g=_*45+f*25,m=.32;r.soft.push(He(ro(.15,m,.006),{rz:38,ry:g,x:u,y:p,z:d}));let y=g*Ue,v=-Math.sin(38*Ue)*m*Math.cos(y),x=Math.sin(38*Ue)*m*Math.sin(y);r.soft.push(He(ro(.11,.28,.006),{rz:80,ry:g,x:u+v,y:p+Math.cos(38*Ue)*m,z:d+x}))}}break}case"snake_plant":{let c=Math.min(.24,n*.3);a(Math.min(t,e)*.4,c);for(let u=0;u<8;u++){let d=(n-c)*(.6+u*7%5*.1),f=u*45,p=f*Ue;r.soft.push(He(ro(.055,d,.012),{rz:4+u%3*5,ry:f,x:Math.sin(p)*.04,y:c,z:Math.cos(p)*.04}))}break}case"cactus":{let c=Math.min(.16,n*.25),u=Math.min(t,e)*.22;a(Math.min(t,e)*.4,c);let d=Math.max(.1,n-c-2*u);r.soft.push(new Gi(u,d,4,12).translate(0,c+u+d/2,0));let f=u*.6;for(let[p,_,g]of[[1,.45,.16],[-1,.6,.12]]){let m=c+(n-c)*_;r.soft.push(He(new Gi(f,.08,4,10),{rz:90,x:p*(u+.05),y:m})),r.soft.push(new Gi(f,g,4,10).translate(p*(u+.12),m+g/2+f*.3,0))}break}case"table_plant":{let c=n*.42;a(Math.min(t,e)*.38,c);let u=new Ws(Math.min(t,e)*.55,1);u.scale(1,(n-c)/(Math.min(t,e)*1.1),1),r.soft.push(u.translate(0,c+(n-c)/2,0));break}case"vase":{let c=Math.min(t,e)/2,u=[[.001,0],[c*.6,0],[c,n*.3],[c*.85,n*.55],[c*.45,n*.82],[c*.55,n*.9]].map(([d,f])=>new Q(d,f));r.body.push(new zr(u,20));for(let[d,f,p,_]of[[0,0,.32,"#f7768e"],[.03,.02,.26,"#e0af68"],[-.03,-.01,.29,"#bb9af7"]])o(Ft(.004,.004,p,d,n*.9+p/2-.04,f,5),"#5f8f4e"),o(new Ws(.035,0).translate(d,n*.9+p-.04,f),_);break}case"picture":o(Z(t,n,e,0,n/2,0),"#1f2335"),r.soft.push(Z(t-.07,n-.07,.004,0,n/2,e/2+.002)),o(He(Z(t*.5,.05,.004),{rz:28,x:t*.05,y:n*.45,z:e/2+.005}),"#e0af68"),o(new Vs(Math.min(t,n)*.12,20).translate(-t*.2,n*.65,e/2+.005),"#f7768e");break;case"wall_mirror":r.body.push(Z(t,n,e,0,n/2,0)),o(Z(t-.05,n-.05,.004,0,n/2,e/2+.002),"#dfe7ff","mirror");break;case"aquarium":{let c=Math.min(.75,n*.6),u=n-c;r.body.push(Z(t,c,e,0,c/2,0)),r.glass.push(Z(t,u,e,0,c+u/2,0)),o(Z(t-.03,u*.82,e-.03,0,c+u*.82/2+.01,0),"#2ac3de","water"),o(Z(t-.03,.04,e-.03,0,c+.03,0),"#c49a6c"),o(Z(t,.03,e,0,n-.015,0),"#1f2335");for(let d=0;d<6;d++)r.soft.push(He(ro(.03,u*(.35+d%3*.15),.006),{rz:(d%2?1:-1)*6,x:-t/2+.12+d*((t-.24)/5),y:c+.05,z:-e/4+d%2*.08}));for(let[d,f,p]of[[-.2,.55,"#ff9e64"],[.15,.4,"#e0af68"],[.3,.65,"#f7768e"]])o(new Rn(.03,8,6).scale(1.6,1,.6).translate(d*t,c+u*f,.02),p);break}case"dartboard":{let c=Math.min(t,n)/2,u=n/2;l(c,e,0,u,0,"#1a1b26");let d=e/2;l(c*.78,.004,0,u,d+.002,"#e0443e"),l(c*.72,.004,0,u,d+.004,"#efe3c6"),l(c*.5,.004,0,u,d+.006,"#2e8b57"),l(c*.44,.004,0,u,d+.008,"#1a1b26"),l(c*.4,.004,0,u,d+.01,"#efe3c6"),l(c*.1,.004,0,u,d+.012,"#2e8b57"),l(c*.045,.004,0,u,d+.014,"#e0443e");break}case"dog_bed":{let c=Ft(1,1,n*.35,0,n*.175,0,28);c.scale(t/2,1,e/2),r.body.push(c);let u=new Xi(1,.17,10,32);u.rotateX(Math.PI/2),u.scale(t/2*.86,n*1.9,e/2*.86),u.translate(0,n*.6,0),r.body.push(u);let d=Ft(1,1,.06,0,n*.38,0,24);d.scale(t*.36,1,e*.34),r.soft.push(d);break}case"monitor":{let c=n*.7;r.body.push(Z(t*.38,.018,e*.85,0,.009,0)),r.body.push(Z(.045,n*.45,.03,0,n*.225,-e*.18)),r.body.push(Z(t,c,.03,0,n-c/2,-e*.12)),r.screen=new On(t-.02,c-.02).translate(0,n-c/2,-e*.12+.016);break}case"printer3d":{r.body.push(Z(t,.07,e,0,.035,0));for(let c of[-1,1])for(let u of[-1,1])r.body.push(Z(.03,n-.07,.03,c*(t/2-.015),(n+.07)/2,u*(e/2-.015)));r.body.push(Z(t,.04,e,0,n-.02,0)),r.glass.push(Z(t-.04,n-.12,.004,0,(n+.02)/2,e/2-.01)),o(Z(t*.75,.012,e*.75,0,.13,0),"#1a1b26"),o(Ft(.006,.006,t-.06,0,0,0,6).rotateZ(Math.PI/2).translate(0,n*.62,0),"#c0caf5"),o(Z(.07,.07,.07,t*.08,n*.62-.02,0),"#ff9e64"),o(Z(.06,.05,.06,-t*.05,.16,.02),"#9ece6a"),o(He(Ft(.09,.09,.07,0,0,0,20),{rz:90,x:t/2+.04,y:n*.62,z:-e*.15}),"#9ece6a");break}case"gas_grill":{let c=t*.62;r.body.push(Z(c,.62,e*.9,0,.36,0));for(let d of[-1,1])o(Z(t*.18,.025,e*.8,d*(c/2+t*.09),.86,0),"#5b6577"),o(He(Ft(.05,.05,.03,0,0,0,14),{rz:90,x:d*(c/2-.06),y:.05,z:e*.35}),"#1a1b26");r.body.push(Z(c,.18,e,0,.76,0));let u=new Hs(e/2,e/2,c,20,1,!1,0,Math.PI);u.rotateZ(Math.PI/2),u.translate(0,.85,0),o(u,"#3b4261"),o(He(Ft(.012,.012,c*.7,0,0,0,8),{rz:90,y:.85+e*.3,z:e/2+.03}),"#c0caf5");for(let d=0;d<3;d++)o(He(Ft(.018,.018,.02,0,0,0,10),{rx:90,x:-c*.25+d*c*.25,y:.72,z:e/2+.005}),"#c0caf5");break}case"office_chair":{for(let c=0;c<5;c++)r.body.push(He(Z(t*.48,.03,.045,t*.24,.06,0),{ry:c*72})),o(new Rn(.025,8,6).translate(0,.025,0).applyMatrix4(new Gt().makeRotationY(c*72*Ue).multiply(new Gt().makeTranslation(t*.46,0,0))),"#1a1b26");o(Ft(.025,.025,.36,0,.26,0,10),"#8a90a2"),r.soft.push(Z(t*.8,.08,e*.78,0,.48,.02)),r.soft.push(Z(t*.74,n-.62,.07,0,.6+(n-.62)/2,-e*.36));for(let c of[-1,1])r.body.push(Z(.05,.03,e*.45,c*t*.42,.68,.02));break}case"washer":{r.body.push(Z(t,n,e,0,n/2,0)),l(Math.min(t,n)*.3,.02,0,n*.46,e/2+.005,"#c0caf5"),l(Math.min(t,n)*.24,.022,0,n*.46,e/2+.008,"#2a2f45","glass"),o(Z(t-.04,.1,.005,0,n-.07,e/2+.003),"#5b6577");break}case"nightstand":case"dresser":{r.body.push(Z(t,n-.06,e,0,.06+(n-.06)/2,0)),h(.06,.05,.03);let c=s==="dresser"?3:1;for(let u=0;u<c;u++){let d=.06+(u+.5)*(n-.06)/c;r.soft.push(Z(t*.25,.015,.01,0,d,e/2+.005)),u>0&&r.soft.push(Z(t-.04,.004,.006,0,.06+u*(n-.06)/c,e/2+.003))}break}case"kitchen_wall":r.body.push(Z(t,n,e,0,n/2,0));for(let c=-t/2+.6;c<t/2-.05;c+=.6)r.soft.push(Z(.006,n-.04,.006,c,n/2,e/2+.003));break;case"side_table":case"round_table":{let c=Math.min(t,e)/2;r.body.push(Ft(c,c,.035,0,n-.0175,0,32)),r.body.push(Ft(.035,.045,n-.035,0,(n-.035)/2,0,12)),r.body.push(Ft(c*.45,c*.5,.025,0,.0125,0,24));break}case"rug":r.soft.push(Z(t,Math.max(n,.008),e,0,Math.max(n,.008)/2,0));break;default:r.body.push(Z(t,n,e,0,n/2,0))}return r}var or=class{constructor(t,e={}){this.container=t,this.opts={theme:"neon",quality:"auto",interactive:!0,labels:!0,walls:"full",...e},this.theme=hn[this.opts.theme]||hn.neon,this.hass=null,this.plan=null,this.floorId="all",this.selection=null,this.dyn={lights:[],openings:[],screens:[],sensors:[],rooms:[],people:[],shutters:[]},this.visible=!0,this._needsRender=!0,this._raf=0,this._clock=new Ks,this._fitted=!1;let n=this.opts.quality,i=n==="low"||n==="auto"&&(navigator.hardwareConcurrency||4)<=4&&/Android|iPad|iPhone/i.test(navigator.userAgent);this.lowEnd=i,this.renderer=new zs({antialias:!1,powerPreference:i?"low-power":"high-performance"}),this._maxRatio=Math.min(window.devicePixelRatio||1,i?1:n==="high"?2:1.5),this._ratio=this._maxRatio,this._slow=0,this.renderer.setPixelRatio(this._ratio),this.renderer.outputColorSpace=be,this.renderer.toneMapping=ji,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.style.display="block",this.renderer.domElement.style.touchAction="none",t.appendChild(this.renderer.domElement),this.labelRenderer=new Ga,Object.assign(this.labelRenderer.domElement.style,{position:"absolute",inset:"0",pointerEvents:"none",zIndex:"1"}),t.appendChild(this.labelRenderer.domElement),this.scene=new $s,this.camera=new Oe(42,1,.05,400),this.camera.position.set(-6,9,10),this.controls=new Oa(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minDistance=1.5,this.controls.maxDistance=80,this.controls.screenSpacePanning=!0,this.controls.addEventListener("change",()=>this.requestRender()),this.controls.addEventListener("start",()=>this._camAnim=null),this.ambient=new Zs(16777215,this.theme.ambient),this.hemi=new Ys(12571391,1710886,this.theme.hemi),this.sun=new Zi(16777215,.45),this.sun.position.set(-8,14,6),this.scene.add(this.ambient,this.hemi,this.sun),this.root=new ye,this.scene.add(this.root),this._setupComposer(),this._applyThemeBasics(),this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(t),"IntersectionObserver"in window&&(this._io=new IntersectionObserver(r=>{this.visible=r.some(o=>o.isIntersecting),this.visible&&this.requestRender()}),this._io.observe(t)),this._onVis=()=>!document.hidden&&this.requestRender(),document.addEventListener("visibilitychange",this._onVis),this.opts.interactive&&this._setupPicking(),this.resize()}_setupComposer(){if(this.composer=null,this.lowEnd)return;let t=this.theme.bloom,e=this.renderer.getDrawingBufferSize(new Q),n=new Fe(Math.max(1,e.x),Math.max(1,e.y),{samples:this.opts.quality==="high"?8:4,type:on});this.composer=new $a(this.renderer,n),this.composer.addPass(new Va(this.scene,this.camera)),this.bloom=new Qs(new Q(256,256),t.strength,t.radius,t.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new Ha)}_applyThemeBasics(){let t=this.theme,e=this.opts.theme==="neon";this.scene.background=e?Av():qe(t.background),e&&!this._stars&&(this._stars=Rv(),this.scene.add(this._stars)),this._stars&&(this._stars.visible=e),this.scene.fog=null,this.ambient.intensity=t.ambient,this.hemi.intensity=t.hemi,this.renderer.toneMappingExposure=t.exposure??1,this.sun.intensity=this.opts.theme==="day"?1.1:.45,this.bloom&&(this.bloom.strength=t.bloom.strength,this.bloom.radius=t.bloom.radius,this.bloom.threshold=t.bloom.threshold)}setOptions(t){let e=t.theme&&t.theme!==this.opts.theme;Object.assign(this.opts,t),e&&(this.theme=hn[this.opts.theme]||hn.neon,this._applyThemeBasics()),this.rebuild()}resize(){let t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width=`${t}px`,this.renderer.domElement.style.height=`${e}px`,this.labelRenderer.setSize(t,e),this.composer&&(this.composer.setSize(t,e),this.bloom?.resolution.set(t/2,e/2)),this.requestRender()}requestRender(){this._needsRender=!0,this._raf||(this._raf=requestAnimationFrame(()=>this._frame()))}_frame(){if(this._raf=0,!this.visible||document.hidden)return;let t=this._clock.getDelta(),e=Math.min(.1,t);this._continuous&&this.opts.quality==="auto"&&!this._camAnim&&!this._flash&&(this._slow=t>.04?this._slow+1:Math.max(0,this._slow-2),this._slow>24&&this._ratio>.76&&(this._slow=0,this._ratio=Math.max(.75,Math.round((this._ratio-.25)*100)/100),this.renderer.setPixelRatio(this._ratio),this.composer?.setPixelRatio?.(this._ratio),this.resize()));let n=this.controls.update(),i=this._animate(e);(this._needsRender||n||i)&&(this._needsRender=!1,this._stars&&this._stars.position.copy(this.camera.position),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.labelRenderer.render(this.scene,this.camera)),this._continuous=n||i,this._continuous&&(this._raf=requestAnimationFrame(()=>this._frame()))}setPlan(t,e="all"){let n=!this.plan||t?.id!==this.plan?.id||(e||"all")!==this.floorId;this.plan=t,this.floorId=e||"all",n||!this._built||this._built.key!==this._buildKey()?this.rebuild():this._patch(),(n||!this._fitted)&&this.fit()}setHass(t){this.hass=t;let e=this._watch,n=this._watchStates;if(e&&n&&t){let i=!0;for(let r=0;r<e.length;r++)if(t.states?.[e[r]]!==n[r]){i=!1;break}if(i)return}this._applyStates()}setSelection(t){this.selection=t,this._updateSelectionBox(),this.requestRender()}visibleFloors(){return this.plan?this.floorId==="all"?this.plan.floors:this.plan.floors.filter(t=>t.id===this.floorId):[]}_disposeObj(t){t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n.map?.userData.own&&n.map.dispose(),n.userData.shared||n.dispose()}),e.isCSS2DObject&&e.element.remove()})}_disposeRoot(){clearTimeout(this._batchT),this._flash=null,this._flashMat=null,this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>(e.map?.userData.own&&e.map.dispose(),e.dispose())),t.isCSS2DObject&&t.element.remove()}),this.root.clear();for(let t of this._mc?.values()||[])for(let e of Object.values(t.isMaterial?{m:t}:t))e?.dispose?.();this._mc=new Map,this.dyn={lights:[],openings:[],screens:[],sensors:[],rooms:[],people:[],shutters:[]},this._selBox=null,this._built=null,this._groundKey=null,this._pointLights=0}_buildKey(){let t=this._settings;return JSON.stringify([this.visibleFloors().map(e=>e.id),t.colored_floors,t.outlines])}_structKey(t){let e=t.items.filter(n=>n.kind==="window"||n.kind==="door").map(n=>[n.x,n.y,n.w,n.d,n.h,n.z,n.rot,n.kind,n.type]);return JSON.stringify([t.elevation,t.wall_height,t.wall_thickness,t.rooms,e])}_itemKey(t,e,n){let i=JSON.stringify(n);return n.kind==="window"||n.kind==="door"||n.kind==="sensor"?i+e.structKey:n.kind==="light"?i+t.wall_height:i}_tag(t,e){let n={};for(let r in this.dyn)n[r]=this.dyn[r].length;e();let i=0;for(let r in this.dyn)for(let o=n[r];o<this.dyn[r].length;o++)this.dyn[r][o]._o=t,i++;return i}_dropOwner(t){for(let e in this.dyn){let n=[];for(let i of this.dyn[e])i._o!==t?n.push(i):e==="people"&&i.fig&&(i.fig.parent?.remove(i.fig),this._disposeObj(i.fig));this.dyn[e]=n}}rebuild(){if(this._disposeRoot(),!this.plan)return this.requestRender();let t=this.visibleFloors();this._built={key:this._buildKey(),floors:new Map},this._buildGround(t);for(let e of t){let n=new ye;n.position.y=e.elevation,n.userData.floorId=e.id,this.root.add(n);let i={group:n,struct:null,structKey:"",items:new Map,batch:null};this._built.floors.set(e.id,i),this._buildStruct(e,i,this._structKey(e));for(let r of e.items)this._addItem(e,i,r,this._itemKey(e,i,r),!1);this._rebatch(i,!0)}this._afterBuild()}_patch(){let t=this.visibleFloors(),e=!1,n=!1;for(let i of t){let r=this._built.floors.get(i.id);r.group.position.y=i.elevation;let o=this._structKey(i);o!==r.structKey&&(this._buildStruct(i,r,o),e=!0);let a=!1,l=new Set;for(let h of i.items){l.add(h.id);let c=r.items.get(h.id),u=this._itemKey(i,r,h);c&&c.key===u||(c&&(a=this._removeItem(r,h.id)||a),this._addItem(i,r,h,u,!0),e=!0,n=!0)}for(let h of[...r.items.keys()])l.has(h)||(a=this._removeItem(r,h)||a,e=!0);a&&this._rebatch(r,!1)}e&&(this._buildGround(t),n&&this._scheduleBatch(),this._afterBuild())}_afterBuild(){for(let e of this.dyn.rooms){let n=this.plan.floors.find(i=>i.id===e.floor.id)||e.floor;e.floor=n,e.lights=n.items.filter(i=>i.kind==="light"&&i.entity&&Be([i.x,i.y],e.room.points))}let t=new Set;for(let e of this.dyn.lights)t.add(e.it.entity);for(let e of this.dyn.rooms)e.room.presence&&t.add(e.room.presence);for(let e of this.dyn.openings)t.add(e.it.entity);for(let e of this.dyn.shutters)t.add(e.cover);for(let e of this.dyn.screens)t.add(e.it.entity);for(let e of this.dyn.sensors)t.add(e.it.entity);for(let e of this.dyn.people)t.add(e.entity);t.delete(null),t.delete(void 0),this._watch=[...t],this._updateSelectionBox(),this._applyStates(),this.requestRender()}_buildGround(t){let e=t.map(eo);if(!e.length)return;let n=Math.floor(Math.min(...e.map(c=>c.minX))-3),i=Math.ceil(Math.max(...e.map(c=>c.maxX))+3),r=Math.floor(Math.min(...e.map(c=>c.minY))-3),o=Math.ceil(Math.max(...e.map(c=>c.maxY))+3),a=Math.min(...t.map(c=>c.elevation)),l=[n,i,r,o,a].join("|");if(l===this._groundKey)return;this._groundKey=l,this._ground&&(this.root.remove(this._ground),this._disposeObj(this._ground));let h=new ye;if(this.opts.theme==="neon"){let c=Math.ceil(Math.max(i-n,o-r)*1.5)+6,u=new jt(new On(c,c),new fn({map:Cv(c),transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set((n+i)/2,a-.01,(r+o)/2),u.renderOrder=-1,h.add(u)}else{let c=new jt(new On(i-n,o-r),new se({color:this.theme.ground,roughness:1}));c.rotation.x=-Math.PI/2,c.position.set((n+i)/2,a-.012,(r+o)/2),h.add(c)}this._ground=h,this.root.add(h)}_buildStruct(t,e,n){e.struct&&(e.group.remove(e.struct),this._disposeObj(e.struct),this._dropOwner(`s:${t.id}`));let i=new ye;this._tag(`s:${t.id}`,()=>{this._buildRooms(t,i),this._buildWalls(t,i),this._buildRailings(t,i)}),e.struct=i,e.structKey=n,e.group.add(i)}_addItem(t,e,n,i,r){let o=(this._pointLights||0)<bv&&!this.lowEnd,a=null,l=this._tag(`i:${n.id}`,()=>{a=this._buildItem(t,n,o)});if(!a){e.items.set(n.id,{key:i,obj:null});return}a.userData.hasPointLight&&(this._pointLights=(this._pointLights||0)+1);let h=l===0&&n.kind==="furniture";h&&a.traverse(c=>c.isCSS2DObject?h=!1:null),e.items.set(n.id,{key:i,obj:a,static:h,box:Sv(a),fresh:r,batched:!1}),e.group.add(a)}_removeItem(t,e){let n=t.items.get(e);return n?(t.items.delete(e),this._dropOwner(`i:${e}`),n.obj&&(n.obj.userData.hasPointLight&&this._pointLights--,n.obj.parent?.remove(n.obj),this._disposeObj(n.obj)),!!n.batched):!1}_scheduleBatch(){clearTimeout(this._batchT),this._batchT=setTimeout(()=>{if(this._built){for(let t of this._built.floors.values())[...t.items.values()].some(e=>e.static&&e.fresh)&&this._rebatch(t,!0);this.requestRender()}},1200)}_rebatch(t,e){t.batch&&(t.group.remove(t.batch),t.batch.traverse(l=>l.geometry?.dispose()),t.batch=null),t.group.updateMatrixWorld(!0);let n=new Gt().copy(t.group.matrixWorld).invert(),i=new Gt,r=new Map,o=[];for(let[l,h]of t.items)h.obj&&(h.obj.visible=!0),h.batched=!1,!(!h.static||!h.obj||!e&&h.fresh)&&(h.obj.traverse(c=>{if(!(c.isMesh||c.isLineSegments)||!c.geometry||Array.isArray(c.material))return;let u=(c.isMesh?"m":"l")+c.material.uuid,d=r.get(u);d||r.set(u,d={mat:c.material,line:!c.isMesh,geos:[],ranges:[],n:0});let f=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();i.multiplyMatrices(n,c.matrixWorld),f.applyMatrix4(i);let p=f.attributes.position.count;d.ranges.push({start:d.n,end:d.n+p,pick:c.userData.pick||{type:"item",id:l,entity:null}}),d.n+=p,d.geos.push(f)}),h.batched=!0,h.fresh=!1,o.push(h));if(!o.length)return;let a=new ye;for(let l of r.values()){let h=l.geos.length>1?Oh(l.geos,!1):l.geos[0],c=h?[[h,l.ranges]]:l.geos.map((u,d)=>[u,[{...l.ranges[d],start:0,end:l.ranges[d].end-l.ranges[d].start}]]);h&&l.geos.length>1&&l.geos.forEach(u=>u.dispose());for(let[u,d]of c){let f=l.line?new Fn(u,l.mat):new jt(u,l.mat);l.line||(f.userData.ranges=d),a.add(f)}}for(let l of o)l.obj.visible=!1;t.batch=a,t.group.add(a)}get _settings(){return{colored_floors:!1,outlines:"subtle",...this.plan?.settings||{}}}_buildRooms(t,e){let n=this.theme,i=!!this._settings.colored_floors;for(let r of t.rooms){let o=new $r(r.points.map(([T,P])=>new Q(T,-P))),a=new Sa(o),l=r.points.map(T=>T[0]),h=r.points.map(T=>-T[1]),c=Math.min(...l),u=Math.min(...h),d=Math.max(.01,Math.max(...l)-c),f=Math.max(.01,Math.max(...h)-u),p=a.attributes.position,_=new Float32Array(p.count*2);for(let T=0;T<p.count;T++)_[T*2]=(p.getX(T)-c)/d,_[T*2+1]=(p.getY(T)-u)/f;let g=Qe(r),m,y;if(g.outdoor){for(let T=0;T<p.count;T++)_[T*2]=p.getX(T)/2,_[T*2+1]=p.getY(T)/2;m=this.opts.theme==="neon"?gn(n.floor,g.floor,.55):qe(g.floor),y=new se({color:m,map:Tv(g.id),roughness:.95,metalness:0,emissive:0})}else m=i?gn(n.floor,r.color||"#7aa2f7",n.floorTint):qe(n.floor),y=new se({color:m,map:Ev(),roughness:.9,metalness:0,emissive:0});a.setAttribute("uv",new Ae(_,2));let v=new jt(a,y);if(v.rotation.x=-Math.PI/2,v.position.y=g.outdoor?5e-4:.002,v.userData.pick={type:"room",id:r.id,entity:r.presence||null},e.add(v),i){let T=new Nr(new ie().setFromPoints(r.points.map(([P,w])=>new C(P,.006,w))),new An({color:r.color,transparent:!0,opacity:this.opts.theme==="neon"?.6:.4}));e.add(T)}let x=mn(r.points),R=null;if(this.opts.labels){let T=document.createElement("div");T.className="p3d-label room",T.textContent=r.name,Object.assign(T.style,Hf(this.theme,i?r.color:"#2ec4b0")),R=new Yr(T),R.position.set(x[0],.05,x[1]),e.add(R)}let E=t.items.filter(T=>T.kind==="light"&&T.entity&&Be([T.x,T.y],r.points));this.dyn.rooms.push({room:r,floor:t,mat:y,base:m,lights:E,label:R,center:x}),r.presence&&this.dyn.people.push(this._makePerson(e,x,r.color,r.presence,r.id))}}_buildRailings(t,e){let n=qa(t);if(!n.length)return;let i=1,r=this.theme.furnitureMode==="neon",o=new se({color:r?gn(this.theme.floor,"#c0caf5",.55):qe("#8a90a2"),roughness:.4,metalness:.5}),a=[],l=[];for(let h of n){let c=Math.hypot(h.b[0]-h.a[0],h.b[1]-h.a[1]),u=Math.atan2(h.b[1]-h.a[1],h.b[0]-h.a[0]),d=(p,_,g)=>(p.rotateY(-u),p.translate(h.a[0]+Math.cos(u)*_,g,h.a[1]+Math.sin(u)*_),p);a.push(d(new Ke(c+.04,.045,.06),c/2,i)),a.push(d(new Ke(c,.03,.04),c/2,.08));let f=Math.max(1,Math.round(c/1.2));for(let p=0;p<=f;p++)a.push(d(new Ke(.045,i,.045),p*c/f,i/2));l.push(d(new Ke(c-.06,i-.16,.012),c/2,i/2+.03))}if(this._addParts(e,a,o,null,null),this._addParts(e,l,this._glassMat(),null,null),this.theme.wallEdge!==void 0){let h=[];for(let u of n)h.push(new C(u.a[0],i+.025,u.a[1]),new C(u.b[0],i+.025,u.b[1]));let c=new Fn(new ie().setFromPoints(h),new An({color:this.theme.wallEdge,transparent:!0,opacity:(this.theme.wallEdgeOpacity??.7)*.8}));e.add(c)}}_buildWalls(t,e){let n=this.theme,i=this.opts.walls;if(i==="off")return;let r=i==="low"?Math.min(1.1,t.wall_height):t.wall_height,o=t.wall_thickness,a=nr(t),l=[];for(let f of a){let p=Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),_=Math.atan2(f.dir[1],f.dir[0]),g=Lf(f,t.items,o),m=[],y=0;for(let v of g)v.s>y&&m.push([y,v.s,0,r]),v.z0>.01&&m.push([v.s,v.e,0,Math.min(v.z0,r)]),v.z1<r-.01&&m.push([v.s,v.e,v.z1,r]),y=Math.max(y,v.e);y<p&&m.push([y,p,0,r]);for(let[v,x,R,E]of m){if(x-v<.005||E-R<.005)continue;let T=Z(x-v+(v===0?o/2:0)+(x>=p-1e-6?o/2:0),E-R,o),P=(v+x)/2+((x>=p-1e-6?o/4:0)-(v===0?o/4:0)),w=new Gt().makeTranslation(f.a[0]+f.dir[0]*P,(R+E)/2,f.a[1]+f.dir[1]*P).multiply(new Gt().makeRotationY(-_));T.applyMatrix4(w),l.push(T)}}let h=Bf(l);if(!h)return;zf(h,n.wallBottom??n.wall,n.wallTop??n.wall,0,r);let c=new se({color:16777215,vertexColors:!0,roughness:.85,transparent:n.wallOpacity<1,opacity:n.wallOpacity,depthWrite:n.wallOpacity>=.85}),u=new jt(h,c);u.renderOrder=1,e.add(u);let d=this._wallTopOutline(a,o,r+.004);if(d.length){let f=new Fn(new ie().setFromPoints(d),new An({color:n.wallEdge,transparent:!0,opacity:n.wallEdgeOpacity}));f.renderOrder=2,e.add(f)}}_wallTopOutline(t,e,n){let i=(o,a)=>Math.hypot(o[0]-a[0],o[1]-a[1])<.02,r=[];for(let o of t){let a=[-o.dir[1],o.dir[0]],l=Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1]),h=(d,f)=>{for(let p of t)if(p!==o){if(i(d,p.a))return{kind:"corner",d:p.dir};if(i(d,p.b))return{kind:"corner",d:[-p.dir[0],-p.dir[1]]}}for(let p of t)if(p!==o&&es(d,p.a,p.b).dist<.02)return{kind:"tee"};return{kind:"free",away:f}},c=h(o.a,[-o.dir[0],-o.dir[1]]),u=h(o.b,o.dir);for(let d of[1,-1]){let f=[a[0]*d*(e/2),a[1]*d*(e/2)],p=v=>{if(v.kind==="tee")return-e/2;if(v.kind==="free")return e/2;let x=v.d[0]*a[0]*d+v.d[1]*a[1]*d;return x>.1?-e/2:x<-.1?e/2:0},_=-p(c),g=l+p(u);if(g-_<.01)continue;let m=[o.a[0]+o.dir[0]*_+f[0],o.a[1]+o.dir[1]*_+f[1]],y=[o.a[0]+o.dir[0]*g+f[0],o.a[1]+o.dir[1]*g+f[1]];r.push(new C(m[0],n,m[1]),new C(y[0],n,y[1]))}for(let[d,f,p]of[[o.a,c,-1],[o.b,u,1]]){if(f.kind!=="free")continue;let _=[d[0]+o.dir[0]*p*(e/2),d[1]+o.dir[1]*p*(e/2)];r.push(new C(_[0]+a[0]*(e/2),n,_[1]+a[1]*(e/2)),new C(_[0]-a[0]*(e/2),n,_[1]-a[1]*(e/2)))}}return r}_cached(t,e){let n=this._mc||=new Map,i=n.get(t);if(!i){i=e();for(let r of i.isMaterial?[i]:Object.values(i))r&&(r.userData.shared=!0);n.set(t,i)}return i}_materials(t){return this._cached(`mats|${t}`,()=>{let e=this._makeMaterials(t);return sr(e.body),sr(e.soft),e})}_makeMaterials(t){let e=this.theme,n=this._settings.outlines,i=n==="off"?0:n==="strong"?e.edgeOpacity:e.edgeOpacity*.32,r=i>0?new An({color:e.furnitureMode==="neon"?gn(t,"#ffffff",.1):5989751,transparent:!0,opacity:i}):null;return e.furnitureMode==="neon"?{body:new se({color:gn(e.floor,t,.45),roughness:.65,vertexColors:!0}),soft:new se({color:gn(e.floor,t,.65),roughness:.85,vertexColors:!0}),edge:r,softEdge:n==="strong"?r:null}:{body:new se({color:qe(t),roughness:.75,vertexColors:!0}),soft:new se({color:gn(t,"#ffffff",.35),roughness:.95,vertexColors:!0}),edge:r,softEdge:null}}_extraMat(t,e){return this._cached(`extra|${e}|${t}`,()=>sr(this._makeExtraMat(t,e)))}_makeExtraMat(t,e){let n=this.theme.furnitureMode==="neon";return e==="glass"?this._glassMat():e==="mirror"?new se({color:qe(t),metalness:.25,roughness:.15,emissive:qe("#7aa2f7"),emissiveIntensity:n?.22:.08}):e==="water"?new se({color:qe(t),transparent:!0,opacity:.45,roughness:.1,emissive:qe(t),emissiveIntensity:n?.25:.08,depthWrite:!1}):new se({color:n?gn(this.theme.floor,t,.82):qe(t),roughness:.75,vertexColors:!0})}_glassMat(){return new se({color:this.theme.glass,transparent:!0,opacity:.28,roughness:.1,metalness:.1,emissive:0,depthWrite:!1})}_addParts(t,e,n,i,r){let o=Bf(e);if(!o)return null;n.vertexColors&&(o.computeBoundingBox(),zf(o,8093580,16777215,o.boundingBox.min.y,o.boundingBox.max.y));let a=new jt(o,n);return a.userData.pick=r,t.add(a),i&&o.attributes.position.count<2400&&t.add(new Fn(new Gs(o,35),i)),a}_buildItem(t,e,n){let i=new ye;i.position.set(e.x,e.z,e.y),i.rotation.y=-e.rot*Ue,i.userData.itemId=e.id;let r={type:"item",id:e.id,entity:e.entity||null},o=this._materials(e.color||"#8a90a2");if(e.kind==="furniture"){let a=Dv(e.type,e.w,e.d,e.h,e);this._addParts(i,a.body,o.body,o.edge,r),this._addParts(i,a.soft,o.soft,o.softEdge,r),a.glass.length&&this._addParts(i,a.glass,this._cached("glass",()=>this._glassMat()),null,r);let l=new Map;for(let h of a.extra){let c=`${h.kind}|${h.color}`;l.has(c)||l.set(c,{...h,geos:[]}),l.get(c).geos.push(h.geo)}for(let h of l.values())this._addParts(i,h.geos,this._extraMat(h.color,h.kind),null,r);if(a.screen){let h=sr(new se({color:723986,emissive:0,roughness:.3})),c=new jt(a.screen,h);c.userData.pick=r,i.add(c),e.entity&&this.dyn.screens.push({it:e,mat:h})}if(a.glow.length){let h=Xe(e.type),c=sr(new se({color:o.body.color.clone(),emissive:0,roughness:.5,vertexColors:!1}));e.type.startsWith("echo")&&c.color.set(2040629),this._addParts(i,a.glow,c,null,r),e.entity&&this.dyn.screens.push({it:e,mat:c,color:h.glow||"#7aa2f7",glowPart:!0})}return i}return e.kind==="light"?this._buildLight(t,e,i,o,r,n):e.kind==="window"||e.kind==="door"?this._buildOpening(t,e,i,r):e.kind==="sensor"?this._buildSensor(t,e,i,o,r):null}_buildLight(t,e,n,i,r,o){let a=e.w,l=e.h,h=e.d,c=new se({color:3817301,emissive:0,roughness:.4}),u=this.theme.furnitureMode==="neon"?i.body:new se({color:14212328,roughness:.6}),d=new C(0,l/2,0),f=[],p=[];switch(e.type){case"ceiling":f.push(Ft(a/2,a/2,l*.4,0,l*.8,0,28)),p.push(Ft(a/2-.01,a/2-.01,l*.6,0,l*.3,0,28)),d.set(0,-.05,0);break;case"spot":f.push(Ft(a/2,a/2,l,0,l/2+.005,0,14)),p.push(Ft(a/2-.01,a/2-.01,.01,0,0,0,14)),d.set(0,-.05,0);break;case"pendant":{let R=Math.max(.05,t.wall_height-(e.z+l));f.push(Ft(.006,.006,R,0,l+R/2,0,6)),f.push(Ft(.03,a/2,l*.8,0,l*.6,0,20,!0)),p.push(new Rn(Math.min(.07,a*.2),12,8).translate(0,l*.25,0)),d.set(0,l*.1,0);break}case"floor_lamp":case"table_lamp":{let R=Math.min(.32,l*.35);f.push(Ft(a*.32,a*.38,.03,0,.015,0,16)),f.push(Ft(.012,.012,l-R,0,(l-R)/2,0,6)),p.push(Ft(a*.38,a/2,R,0,l-R/2,0,20,!1)),d.set(0,l-R/2,0);break}case"chain":{let R=e.pts||[],E=0,T=0;for(let P=1;P<R.length;P++){let[w,M]=R[P-1],[I,F]=R[P],N=Math.hypot(I-w,F-M);if(N<.01)continue;let B=new Hs(.004,.004,N,5);B.rotateZ(Math.PI/2),B.rotateY(-Math.atan2(F-M,I-w)),B.translate((w+I)/2,.012,(M+F)/2),f.push(B);let K=Math.max(1,Math.round(N/.12));for(let H=P===1?0:1;H<=K;H++)p.push(new Rn(.016,6,4).translate(w+(I-w)*H/K,0,M+(F-M)*H/K))}for(let[P,w]of R)E+=P,T+=w;d.set(E/Math.max(1,R.length),0,T/Math.max(1,R.length));break}case"strip":p.push(Z(a,Math.max(l,.01),Math.max(h,.01),0,Math.max(l,.01)/2,0)),d.set(0,.15,0);break;default:p.push(new Rn(Math.min(a,l)/2,16,12).translate(0,l/2,0))}f.length&&this._addParts(n,f,u,i.edge,r);let _=this._addParts(n,p,c,null,r),g=null;if(o&&e.entity){if(g=new Ra(16767392,0,e.type==="strip"?6:9,1.35),g.position.copy(d),["ceiling","pendant","spot"].includes(e.type)?g.position.y=Math.min(g.position.y,-.35):g.position.y=Math.max(g.position.y,1.35-e.z),e.type==="strip"&&(g.position.z+=.5),e.type==="chain"){let E=er(t,[e.x,e.y]);if(E){let[T,P]=mn(E.points),w=e.rot*Ue,M=T-e.x,I=P-e.y,F=M*Math.cos(w)+I*Math.sin(w),N=-M*Math.sin(w)+I*Math.cos(w);g.position.x+=(F-g.position.x)*.45,g.position.z+=(N-g.position.z)*.45}}n.add(g),n.userData.hasPointLight=!0}let m=new fn({color:16767392,map:Pv(),transparent:!0,opacity:0,depthWrite:!1,blending:Is}),y=["ceiling","pendant","spot"].includes(e.type),v=e.type==="strip"?Math.max(.6,a/2+.6):e.type==="chain"?Math.max(a,h)/2+.8:y?2.4:1.3,x=new jt(new On(2,2),m);return x.userData.noBox=!0,x.scale.set(v,e.type==="strip"?.9:v,1),x.rotation.x=-Math.PI/2,x.position.set(0,-e.z+.012,e.type==="strip"?.2:0),n.add(x),e.entity&&this.dyn.lights.push({it:e,mat:c,point:g,halo:x,haloMat:m,lamp:_}),n}_buildOpening(t,e,n,i){if(e.kind==="door"&&!Af.has(e.type))return n;let r=e.w,o=e.h,a=Math.max(.05,e.d),l=.05,h=e.kind==="door"&&e.type==="patio_door",c=this.theme.furnitureMode==="neon"?new se({color:gn(this.theme.floor,e.color,.35),roughness:.6}):new se({color:16777215,roughness:.6}),u=new An({color:qe(e.color),transparent:!0,opacity:.9}),d=[];d.push(Z(r,l,a,0,o-l/2,0)),d.push(Z(l,o,a,-r/2+l/2,o/2,0)),d.push(Z(l,o,a,r/2-l/2,o/2,0)),e.kind==="window"&&d.push(Z(r,l,a,0,l/2,0)),this._addParts(n,d,c,u,i);let f=new ye,p=e.hinge==="right"?1:-1,_=e.invert?-1:1,g;if(e.kind==="window"){g=this._glassMat();let v=r-l*2,x=o-l*2,R=new ye,E=new jt(Z(v,x,.012),g);E.userData.pick=i,R.add(E),R.add(new Fn(new Gs(Z(v,x,.03)),u)),e.open_style==="swing"?(f.position.set(p*(r/2-l),l,0),R.position.set(-p*(v/2),x/2,0)):(f.position.set(0,l,0),R.position.set(0,x/2,0)),f.add(R)}else{g=h?this._glassMat():this.theme.furnitureMode==="neon"?new se({color:gn(this.theme.floor,e.color,.3),roughness:.7,emissive:0}):new se({color:qe(e.color),roughness:.7,emissive:0});let v=r-l*2,x=o-l,R=Z(v,x,h?.015:.04,-p*(v/2),x/2,0),E=new jt(R,g);E.userData.pick=i,f.position.set(p*(r/2-l),0,0),f.add(E),f.add(new Fn(new Gs(R),u))}n.add(f);let m={it:e,pivot:f,leafMat:g,axis:"y",target:0,current:0,maxAngle:0};e.kind==="window"&&e.open_style!=="swing"?(m.axis="x",m.maxAngle=-.22*_):e.kind==="window"?m.maxAngle=1.1*p*_:m.maxAngle=1.35*p*_,e.entity&&this.dyn.openings.push(m);let y=Ya(t,e);if(y){let v=r-l*2,x=o-l*2,R=Iv().clone();R.needsUpdate=!0,R.repeat.set(1,x/.06);let E=new se({color:this.theme.furnitureMode==="neon"?7041936:14212328,map:R,roughness:.8}),T=Z(v,x,.03,0,-x/2,0),P=new jt(T,E);P.userData.pick={type:"item",id:e.id,entity:y};let w=new ye;w.position.set(0,o-l,a/2+.03),w.add(P),w.scale.y=.001,w.visible=!1,n.add(w),this.dyn.shutters.push({it:e,cover:y,holder:w,current:0,target:0})}return n}_buildSensor(t,e,n,i,r){let o=new se({color:gn("#24283b",e.color,.4),emissive:0,roughness:.5}),a=new jt(Ft(e.w/2,e.w/2,e.h,0,e.h/2,0,16),o);a.userData.pick=r,n.add(a);let l={it:e,mat:o,label:null,person:null};if(e.show==="value"||e.entity&&Ee(e.entity)==="sensor"){let h=document.createElement("div");h.className="p3d-label value",Object.assign(h.style,Hf(this.theme,e.color,!0));let c=new Yr(h);c.position.set(0,e.h+.12,0),n.add(c),l.label=c}if(e.show==="person"&&e.entity){let h=er(t,[e.x,e.y]),c=h?mn(h.points):[e.x,e.y];if(!(h&&this.dyn.people.some(d=>d.roomId===h.id))){let d=this.root.children.find(f=>f.userData.floorId===t.id);l.person=this._makePerson(d||this.root,c,e.color,e.entity,h?.id),this.dyn.people.push(l.person)}}return e.entity&&this.dyn.sensors.push(l),n}_makePerson(t,[e,n],i,r,o){let a="#73daca",l=sr(new se({color:gn("#1a1b26",a,.55),emissive:qe(a),emissiveIntensity:.13,transparent:!0,opacity:.92,roughness:.8})),h=new jt(new Wr(.28,.36,32),new fn({color:a,transparent:!0,opacity:.18,side:wn,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.015;let c=new ye,u=new jt(new Gi(.17,.78,4,14),l);u.position.y=.17+.39+.12;let d=new jt(new Rn(.12,16,12),l);return d.position.y=1.36,c.add(u,d,h),c.position.set(e+.55,0,n-.45),c.visible=!1,c.scale.setScalar(.001),t.add(c),{fig:c,mat:l,entity:r,roomId:o,shown:0,target:0}}_updateSelectionBox(){if(this._selBox&&(this._selBox.parent?.remove(this._selBox),this._selBox.geometry.dispose(),this._selBox=null),!(!this.selection||!this._built))for(let t of this._built.floors.values()){let e=t.items.get(this.selection);if(!e?.box||e.box.isEmpty())continue;let n=e.box.clone().expandByScalar(.03);n.min.y+=t.group.position.y,n.max.y+=t.group.position.y,this._selBox=new Pa(n,3065008),this.root.add(this._selBox);return}}_applyStates(){let t=this.hass;if(!t||!this.plan)return;let e=this.theme.furnitureMode==="neon",n=new Map;for(let i of this.dyn.lights){let r=In(t,i.it.entity,i.it.glow);n.set(i.it.id,r);let o=new Et(...r.rgb);r.on?(i.mat.emissive.copy(o),i.mat.emissiveIntensity=(i.it.type==="chain"?.85:Ff(i.it)?.32:e?.42:.5)*r.level,i.mat.color.copy(o).multiplyScalar(.6)):(i.mat.emissive.setRGB(0,0,0),i.mat.color.set(Mi(t,i.it.entity)?5908275:3817301)),i.point&&(i.point.color.copy(o),i.point.intensity=r.on?(Ff(i.it)?6:e?8:4.5)*(.35+.65*r.level):0),i.haloMat.color.copy(o),i.haloMat.opacity=r.on?(e?.1:.07)*r.level:0}for(let i of this.dyn.rooms){let r=new Et(0,0,0),o=0;for(let l of i.lights){let h=n.get(l.id)||In(t,l.entity,l.glow);h.on&&(r.add(new Et(...h.rgb).multiplyScalar(h.level)),o++)}let a=i.room.presence&&me(t,i.room.presence);if(o){let l=e?.07:.035;i.mat.emissive.copy(r.multiplyScalar(l/Math.max(1,o*.7)))}else a?i.mat.emissive.copy(qe(i.room.color)).multiplyScalar(e?.05:.02):i.mat.emissive.setRGB(0,0,0)}for(let i of this.dyn.openings){let r=me(t,i.it.entity),o=r?1:0,a=t.states[i.it.entity];a&&Ee(i.it.entity)==="cover"&&typeof a.attributes?.current_position=="number"&&(o=a.attributes.current_position/100),i.target=i.maxAngle*o,i.leafMat.emissive&&(i.leafMat.emissive.set(r?16752228:0),i.leafMat.emissiveIntensity=r?e?.9:.4:0)}for(let i of this.dyn.shutters)i.target=Za(t,i.cover);for(let i of this.dyn.screens){let r=no(t,i.it.entity,i.glowPart);i.mat.emissive.set(r?i.color||8037111:0),i.mat.emissiveIntensity=r?i.glowPart?e?.9:.6:e?1.1:.7:0}for(let i of this.dyn.sensors){let r=me(t,i.it.entity);i.mat.emissive.copy(r?qe(i.it.color):new Et(0,0,0)),i.mat.emissiveIntensity=r?1.2:0,i.label&&(i.label.element.textContent=Pn(t,i.it.entity))}for(let i of this.dyn.people)i.target=me(t,i.entity)?1:0;this._watchStates=(this._watch||[]).map(i=>t.states?.[i]),this.requestRender()}_animate(t){let e=!1,n=Math.min(1,t*7);if(this._camAnim){let i=this._camAnim,r=performance.now();i.t0??=r,i.t=Math.min(1,(r-i.t0)/750);let o=i.t<.5?4*i.t*i.t*i.t:1-Math.pow(-2*i.t+2,3)/2;this.camera.position.lerpVectors(i.fp,i.tp,o),this.controls.target.lerpVectors(i.ft,i.tt,o),i.t>=1&&(this._camAnim=null),e=!0}if(this._flash){let i=this._flash;i.t+=t,i.line.material.opacity=Math.max(0,1-Math.max(0,i.t-.6)/1.1),i.t>1.7&&(this.root.remove(i.line),i.line.geometry.dispose(),this._flash=null),e=!0}for(let i of this.dyn.openings){let r=i.target-i.current;Math.abs(r)>.002?(i.current+=r*n,e=!0):i.current=i.target,i.pivot.rotation[i.axis]=i.current}for(let i of this.dyn.shutters){let r=i.target-i.current;Math.abs(r)>.003?(i.current+=r*Math.min(1,n*.6),e=!0):i.current=i.target,i.holder.visible=i.current>.01,i.holder.scale.y=Math.max(.001,i.current)}for(let i of this.dyn.people){let r=i.target-i.shown;Math.abs(r)>.01?(i.shown+=r*n,e=!0):i.shown=i.target,i.fig.visible=i.shown>.02,i.fig.scale.setScalar(Math.max(.001,i.shown))}return e}fit(t="iso",e=!1){let n=this.visibleFloors();if(!n.length)return;let i=n.map(eo),r=Math.min(...i.map(m=>m.minX)),o=Math.max(...i.map(m=>m.maxX)),a=Math.min(...i.map(m=>m.minY)),l=Math.max(...i.map(m=>m.maxY)),h=Math.max(...n.map(m=>m.elevation+m.wall_height)),c=Math.min(...n.map(m=>m.elevation)),u=(r+o)/2,d=(a+l)/2,f=Math.max(Math.hypot(o-r,l-a),3),p=this._distFor(f,1.08),_=new C(u,(c+h)/2-.6,d),g=t==="top"?new C(u,c+p*1.05,d+.01):new C(u-p*.42,c+p*.78,d+p*.62);this.camera.near=Math.max(.05,p/200),this.camera.far=Math.max(p*20,700),this.camera.updateProjectionMatrix(),this._moveCamera(g,_,e),this._fitted=!0}_distFor(t,e){let n=this.camera.fov*Math.PI/180;return t/2/Math.tan(n/2)*(this.camera.aspect<1?(e+.05)/this.camera.aspect:e)}_moveCamera(t,e,n){if(!n){this._camAnim=null,this.controls.target.copy(e),this.camera.position.copy(t),this.controls.update(),this.requestRender();return}this._camAnim={fp:this.camera.position.clone(),ft:this.controls.target.clone(),tp:t,tt:e,t:0},this.requestRender()}focusRoom(t){if(!t||!this.plan)return this.fit("iso",!0);let n=this.plan.floors.find(f=>f.rooms.some(p=>p.id===t.id))?.elevation||0,i=t.points.map(f=>f[0]),r=t.points.map(f=>f[1]),o=(Math.min(...i)+Math.max(...i))/2,a=(Math.min(...r)+Math.max(...r))/2,l=Math.max(Math.hypot(Math.max(...i)-Math.min(...i),Math.max(...r)-Math.min(...r)),2.5),h=this._distFor(l,1.45),c=this.camera.position.clone().sub(this.controls.target).normalize();if(c.y<.62){let f=Math.hypot(c.x,c.z)||1;c.set(c.x/f*.78,.62,c.z/f*.78).normalize()}let u=new C(o,n+.4,a);this._moveCamera(u.clone().addScaledVector(c,h),u,!0),this._flash&&(this.root.remove(this._flash.line),this._flash.line.geometry.dispose()),this._flashMat||=new An({color:3065008,transparent:!0,opacity:1}),this._flashMat.opacity=1;let d=new Nr(new ie().setFromPoints(t.points.map(([f,p])=>new C(f,n+.03,p))),this._flashMat);d.userData.keepMat=!0,this.root.add(d),this._flash={line:d,t:0}}_setupPicking(){let t=this.renderer.domElement,e=new Ca,n=new Q,i=null;t.addEventListener("pointerdown",r=>{i={x:r.clientX,y:r.clientY,t:performance.now(),button:r.button}}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("pointerup",r=>{if(!i)return;let o=Math.hypot(r.clientX-i.x,r.clientY-i.y),a=performance.now()-i.t,l=i.button;if(i=null,o>6||!this.opts.onPick)return;let h=t.getBoundingClientRect();n.set((r.clientX-h.left)/h.width*2-1,-((r.clientY-h.top)/h.height)*2+1),e.setFromCamera(n,this.camera);let c=null;for(let u of e.intersectObjects(this.root.children,!0)){if(!Uv(u.object))continue;let d=Nv(u);if(d){c=d;break}}this.opts.onPick(c,l===2||a>550?"hold":"tap",r)})}dispose(){cancelAnimationFrame(this._raf),this._ro?.disconnect(),this._io?.disconnect(),document.removeEventListener("visibilitychange",this._onVis),this._disposeRoot(),this.controls.dispose(),this.composer?.dispose?.(),this.renderer.dispose(),this.renderer.domElement.remove(),this.labelRenderer.domElement.remove()}};function Uv(s){for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0}function Nv(s){let t=s.object;if(t.userData.pick)return t.userData.pick;let e=t.userData.ranges;if(!e||s.faceIndex==null)return null;let n=s.faceIndex*3,i=0,r=e.length-1;for(;i<=r;){let o=i+r>>1;if(n<e[o].start)r=o-1;else if(n>=e[o].end)i=o+1;else return e[o].pick}return null}function Hf(s,t,e=!1){let n=s.furnitureMode==="neon";return{fontFamily:"ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",fontSize:e?"11.5px":"12px",fontWeight:e?"700":"600",color:n?"#e6edf5":"#14202e",background:n?"rgba(13,20,30,0.78)":"rgba(255,255,255,0.88)",border:`1px solid ${t||"#2ec4b0"}${n?"66":"88"}`,borderRadius:"99px",padding:"2px 10px",whiteSpace:"nowrap",boxShadow:n?"0 4px 14px rgba(0,0,0,0.35)":"0 2px 8px rgba(15,27,43,0.12)",backdropFilter:"blur(4px)"}}var Gf=168,qh=new Map,Wh=new Set,ss=[],Xh=!1,Si=null;function Wf(s,t="neon"){return qh.get(`${t}|${s}`)||null}function Xf(s){return Wh.add(s),()=>Wh.delete(s)}function Yh(s,t="neon"){for(let e of s){let n=`${t}|${e}`;!qh.has(n)&&!ss.some(i=>i.key===n)&&ss.push({key:n,type:e,theme:t})}!Xh&&ss.length&&(Xh=!0,setTimeout(qf,30))}function qf(){let s=performance.now(),t=0;try{for(;ss.length&&performance.now()-s<24;){let e=ss.shift();qh.set(e.key,Vv(e.type,e.theme)),t++}}catch(e){console.warn("3DPlan: Vorschaubilder nicht m\xF6glich",e),ss=[]}if(t)for(let e of Wh)e();ss.length?setTimeout(qf,16):(Xh=!1,Fv())}function Ov(){if(Si)return Si;let s=new zs({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});s.setPixelRatio(1),s.setSize(Gf,Gf,!1),s.setClearColor(0,0),s.outputColorSpace=be,s.toneMapping=ji;let t=new $s,e=new Oe(28,1,.01,50);return Si={renderer:s,scene:t,camera:e,lights:null,theme:null},Si}function Fv(){Si&&(Si.renderer.dispose(),Si.renderer.forceContextLoss?.(),Si=null)}function Bv(s,t){if(s.theme===t)return;s.lights&&s.scene.remove(s.lights);let e=hn[t]||hn.neon,n=new ye;n.add(new Zs(16777215,e.ambient*1.1)),n.add(new Ys(12634869,1710886,e.hemi+.35));let i=new Zi(16777215,t==="day"?1.6:1.25);i.position.set(2,4,3),n.add(i);let r=new Zi(8037111,t==="day"?.3:.7);r.position.set(-3,2,-2),n.add(r),s.scene.add(n),s.lights=n,s.theme=t,s.renderer.toneMappingExposure=e.exposure??1}function zv(s){let t=Object.create(or.prototype);return t.opts={theme:s,labels:!1,walls:"full"},t.theme=hn[s]||hn.neon,t.plan={settings:{outlines:"subtle",colored_floors:!1}},t.hass=null,t.root=new ye,t.dyn={lights:[],openings:[],screens:[],sensors:[],rooms:[],people:[],shutters:[]},t}function $v(s,t){let i=s.z+s.h+.3,r=new se({color:t.wallTop,roughness:.9,transparent:!0,opacity:.9}),o=new ye,a=(l,h,c,u)=>{if(l<=.001||h<=.001)return;let d=new jt(new Ke(l,h,.16),r);d.position.set(c,u,0),o.add(d)};return a(.32,i,-s.w/2-.32/2,i/2),a(.32,i,s.w/2+.32/2,i/2),a(s.w,i-s.z-s.h,0,s.z+s.h+(i-s.z-s.h)/2),a(s.w,s.z,0,s.z/2),o}function Vv(s,t){let e=Ov();Bv(e,t);let n=ni.find(x=>x.type===s);if(!n)return null;let i=hn[t]||hn.neon,r=ii("Vorschau",0),o=Bn(s,0,0,r);o.rot=0;let a=o.kind==="window"||o.kind==="door";o.kind==="light"?(o.entity="light.vorschau",o.z=0,r.wall_height=o.h+.28):a||(o.z=0),(n.screen||s.startsWith("echo"))&&(o.entity="media_player.vorschau");let l={...o};o.kind==="door"&&s==="door"&&(l.type="front_door");let h=zv(t),c=new ye,u=null;o.kind==="door"&&s==="passage"||(u=h._buildItem(r,l,!1),u&&c.add(u)),a&&c.add($v(o,i));for(let x of h.dyn.lights)x.mat.emissive.set(16763274),x.mat.emissiveIntensity=x.it.type==="strip"?.9:1.15,x.halo?.parent?.remove(x.halo);for(let x of h.dyn.screens)x.mat.emissive.set(x.glowPart?x.color:4020641),x.mat.emissiveIntensity=1;let d=new dn().setFromObject(c),f=d.getSize(new C),p=d.getCenter(new C);if(!a&&o.kind!=="light"){let x=Math.max(f.x,f.z)*.62+.04,R=new jt(new Vs(x,40),new fn({color:8037111,transparent:!0,opacity:t==="day"?.1:.14,depthWrite:!1}));R.rotation.x=-Math.PI/2,R.position.set(p.x,.001,p.z),c.add(R)}e.scene.add(c);let g=f.z<.12&&f.y>.05||a?new C(.55,.35,1.3):new C(1,.95,1.35);g.normalize();let y=Math.max(.08,f.length()/2)/Math.sin(e.camera.fov*Math.PI/360)*.92;e.camera.position.copy(p).addScaledVector(g,y),e.camera.near=y/50,e.camera.far=y*4,e.camera.updateProjectionMatrix(),e.camera.lookAt(p),e.renderer.render(e.scene,e.camera);let v=e.renderer.domElement.toDataURL("image/png");return e.scene.remove(c),c.traverse(x=>{x.geometry?.dispose?.();let R=x.material;Array.isArray(R)?R.forEach(E=>E.dispose()):R?.dispose?.()}),v}var oo=class extends Se{shouldUpdate(t){if(t.size===1&&t.has("hass")){let e=t.get("hass");if(!e)return!0;let n=this.hass?.states||{},i=e.states||{};for(let r of this.floors||[]){for(let o of r.rooms)if(o.presence&&n[o.presence]!==i[o.presence])return!0;for(let o of r.items)if(o.kind==="light"&&o.entity&&n[o.entity]!==i[o.entity])return!0}return!1}return!0}render(){let t=this.floors||[],e=t.length>1;return V`<div class="bar" part="bar">
      <button class="chip all ${this.active?"":"on"}" title="Ganzen Plan zeigen" @click=${()=>this._pick(null)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
        </svg>
        Alle
      </button>
      ${t.map(n=>V`${e?V`<span class="floor">${n.name}</span>`:X}
        ${n.rooms.map(i=>this._chip(n,i))}`)}
    </div>`}_chip(t,e){let n=0;if(this.hass)for(let r of t.items)r.kind!=="light"||!r.entity||!Be([r.x,r.y],e.points)||In(this.hass,r.entity,r.glow).on&&n++;let i=this.hass&&e.presence&&me(this.hass,e.presence);return V`<button class="chip ${this.active===e.id?"on":""} ${to(e)?"outdoor":""}" title="Zu „${e.name}“ zoomen" @click=${()=>this._pick(e)}>
      <span class="dot" style="background:${e.color}"></span>
      ${e.name}
      ${i?V`<span class="pres" title="Anwesend"></span>`:X}
      ${n?V`<span class="ind" title="${n} Lampe(n) an"
            ><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 21h6v-1.5H9zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z" /></svg
            >${n>1?n:X}</span
          >`:X}
    </button>`}_pick(t){this.active=t?.id||null,this.dispatchEvent(new CustomEvent("focus-room",{detail:{room:t},bubbles:!0,composed:!0})),this.updateComplete.then(()=>this.renderRoot.querySelector(".chip.on")?.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"}))}};_e(oo,"properties",{plan:{attribute:!1},floors:{attribute:!1},hass:{attribute:!1},active:{type:String},revision:{type:Number}}),_e(oo,"styles",Re`
    :host {
      display: block;
      min-width: 0;
      font-family: var(--p3d-font, system-ui, sans-serif);
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      padding: 7px 12px;
      mask-image: linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 18px), transparent 100%);
    }
    .bar::-webkit-scrollbar {
      display: none;
    }
    .chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 30px;
      padding: 0 12px 0 10px;
      border-radius: 99px;
      border: 1px solid var(--p3d-border, #26364b);
      background: var(--p3d-panel, #131e2c);
      color: var(--p3d-text, #e6edf5);
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.12s, border-color 0.12s, color 0.12s, transform 0.12s;
    }
    .chip:hover {
      border-color: var(--p3d-accent, #2ec4b0);
      background: var(--p3d-panel-2, #1a2738);
    }
    .chip:active {
      transform: scale(0.97);
    }
    .chip.on {
      background: var(--p3d-accent, #2ec4b0);
      border-color: var(--p3d-accent, #2ec4b0);
      color: var(--p3d-accent-ink, #06201c);
    }
    .dot {
      width: 9px;
      height: 9px;
      border-radius: 3px;
      flex: none;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.06);
    }
    .chip.outdoor .dot {
      border-radius: 50%;
    }
    .chip.on .dot {
      box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.18);
    }
    .ind {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 11px;
      font-weight: 700;
      color: #f0b24a;
    }
    .chip.on .ind {
      color: inherit;
      opacity: 0.85;
    }
    .ind svg {
      width: 13px;
      height: 13px;
    }
    .pres {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #45d3c5;
      box-shadow: 0 0 0 3px rgba(69, 211, 197, 0.22);
    }
    .chip.on .pres {
      background: currentColor;
      box-shadow: none;
    }
    .floor {
      flex: none;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--p3d-muted, #8fa0b4);
      padding: 0 2px 0 8px;
    }
    .all svg {
      width: 15px;
      height: 15px;
    }
  `);customElements.get("p3d-roombar")||customElements.define("p3d-roombar",oo);var Hv=["light","switch","cover","climate","media_player","fan","sensor","binary_sensor","input_boolean","lock","humidifier","vacuum"],Gv=new Set(["door","window","opening","garage_door"]),Wv=new Set(["motion","occupancy","presence"]),Yf={temperature:{label:"Temperatur",digits:1},humidity:{label:"Luftfeuchte",digits:0},carbon_dioxide:{label:"CO\u2082",digits:0},illuminance:{label:"Helligkeit",digits:0}};function Xv(s,t,e){let n=new Set,i=r=>r&&s?.states?.[r]&&n.add(r);for(let r of t.items){let o=Be([r.x,r.y],e.points),a=(r.kind==="window"||r.kind==="door")&&Vh(t,r).some(l=>l.id===e.id);!o&&!a||(i(r.entity),i(r.cover))}if(i(e.presence),i(e.cover),e.area_id)for(let r of ja(s,e.area_id,Hv))s.entities?.[r]?.entity_category||i(r);return[...n]}var ao=class extends Se{shouldUpdate(t){if(t.size===1&&t.has("hass")&&this._ids){let e=t.get("hass");return e?this._ids.some(n=>e.states?.[n]!==this.hass?.states?.[n]):!0}return!0}render(){let{hass:t,room:e,floor:n}=this;if(!e||!n)return X;let i=t?Xv(t,n,e):[];this._ids=i;let r=f=>t.states[f],o=f=>r(f)?.attributes?.device_class,a={light:[],cover:[],climate:[],media:[],toggle:[],openings:[],sensors:[]},l={};for(let f of i){let p=Ee(f);p==="light"?a.light.push(f):p==="cover"?a.cover.push(f):p==="climate"?a.climate.push(f):p==="media_player"?a.media.push(f):["switch","fan","input_boolean","lock","humidifier","vacuum","remote"].includes(p)?a.toggle.push(f):p==="binary_sensor"&&Gv.has(o(f))?a.openings.push(f):p==="sensor"&&Yf[o(f)]&&!l[o(f)]?l[o(f)]=f:(p==="sensor"||p==="binary_sensor")&&a.sensors.push(f)}let h=a.climate.map(f=>r(f)?.attributes?.current_temperature).find(f=>typeof f=="number"),c=e.presence&&r(e.presence)?me(t,e.presence):null,u=a.light.filter(f=>r(f)?.state==="on").length,d=Qe(e);return V`
      <div class="head">
        <span class="sw" style="background:${e.color}"></span>
        <div class="t">
          <b>${e.name}</b>
          <small>${d.id!=="room"?`${d.label} \xB7 `:""}${i.length} Geräte${a.light.length?` \xB7 ${u}/${a.light.length} Lampen an`:""}</small>
        </div>
        ${c!==null?V`<span class="badge ${c?"on":""}">${c?"Anwesend":"Frei"}</span>`:X}
        <button class="x" title="Schließen" @click=${()=>this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}>${zt("close",18)}</button>
      </div>
      <div class="body">
        ${this._stats(l,h)}
        ${a.light.length?V`<div>
              <h5>Licht <span>${u?V`<a @click=${()=>this._call("light","turn_off",a.light)} style="cursor:pointer">alle aus</a>`:V`<a @click=${()=>this._call("light","turn_on",a.light)} style="cursor:pointer">alle an</a>`}</span></h5>
              <div class="rows">${a.light.map(f=>this._light(f))}</div>
            </div>`:X}
        ${a.cover.length?V`<div><h5>Rollos</h5><div class="rows">${a.cover.map(f=>this._cover(f))}</div></div>`:X}
        ${a.climate.length?V`<div><h5>Heizung & Klima</h5><div class="rows">${a.climate.map(f=>this._climate(f))}</div></div>`:X}
        ${a.media.length?V`<div><h5>Medien</h5><div class="rows">${a.media.map(f=>this._media(f))}</div></div>`:X}
        ${a.toggle.length?V`<div><h5>Geräte</h5><div class="rows">${a.toggle.map(f=>this._toggleRow(f))}</div></div>`:X}
        ${a.openings.length?V`<div>
              <h5>Fenster & Türen</h5>
              <div class="grid2x">
                ${a.openings.map(f=>V`<div class="chipx" @click=${()=>tn(this,f)}>
                    <span>${this._name(f)}</span><span class="badge ${me(t,f)?"open":""}">${me(t,f)?"offen":"zu"}</span>
                  </div>`)}
              </div>
            </div>`:X}
        ${a.sensors.length?V`<div>
              <h5>Sensoren</h5>
              <div class="grid2x">
                ${a.sensors.map(f=>V`<div class="chipx ${Mi(t,f)?"unav":""}" @click=${()=>tn(this,f)}>
                    <span>${this._name(f)}</span><span class="val">${this._sensorText(f)}</span>
                  </div>`)}
              </div>
            </div>`:X}
        ${i.length?X:V`<div class="empty">In diesem Raum ist noch nichts verknüpft. Gib dem Raum im Editor einen Home-Assistant-Bereich oder platziere Objekte mit Entitäten.</div>`}
      </div>
    `}_stats(t,e){let n=[];for(let[i,r]of Object.entries(Yf)){let o=t[i],a=o?parseFloat(this.hass.states[o].state):NaN,l=o&&this.hass.states[o].attributes.unit_of_measurement||"";i==="temperature"&&!Number.isFinite(a)&&typeof e=="number"&&(a=e,l="\xB0C"),Number.isFinite(a)&&n.push(V`<div class="stat" @click=${()=>o&&tn(this,o)}>
        <b>${a.toLocaleString("de-DE",{maximumFractionDigits:r.digits,minimumFractionDigits:r.digits})}<small>${l}</small></b>
        <span>${r.label}</span>
      </div>`)}return n.length?V`<div class="stats">${n}</div>`:X}_name(t){let e=wi(this.hass,t),n=this.room?.name;return n&&e.toLowerCase().startsWith(n.toLowerCase()+" ")&&e.length>n.length+2?e.slice(n.length+1):e}_call(t,e,n,i={}){this.hass.callService(t,e,{entity_id:n,...i})}_light(t){let e=this.hass.states[t],n=e.state==="on",i=In(this.hass,t),r=ir(i.rgb),o=e.attributes?.supported_color_modes||[],a=typeof e.attributes?.brightness=="number"||o.some(h=>h!=="onoff"),l=Math.round((e.attributes?.brightness??0)/255*100);return V`<div class="row ${Mi(this.hass,t)?"unav":""}">
      <div class="line">
        <button class="ic ${n?"on":""}" style=${n?`background:${r};box-shadow:0 0 14px ${r}`:""} @click=${()=>this._call("light","toggle",t)}>${zt("bulb",18)}</button>
        <div class="nm" @click=${()=>tn(this,t)}><b>${this._name(t)}</b><small>${n?a?`${l} %`:"an":"aus"}</small></div>
        <button class="sw2 ${n?"on":""}" title=${n?"Ausschalten":"Einschalten"} @click=${()=>this._call("light","toggle",t)}></button>
      </div>
      ${n&&a?V`<input type="range" min="1" max="100" .value=${String(l||100)} style="accent-color:${r}"
            @change=${h=>this._call("light","turn_on",t,{brightness_pct:Number(h.target.value)})} />`:X}
    </div>`}_cover(t){let n=this.hass.states[t].attributes?.current_position;return V`<div class="row">
      <div class="line">
        <div class="nm" @click=${()=>tn(this,t)}><b>${this._name(t)}</b><small>${typeof n=="number"?`${n} % offen`:Pn(this.hass,t)}</small></div>
        <div class="btns">
          <button class="mini" title="Öffnen" @click=${()=>this._call("cover","open_cover",t)}>▲</button>
          <button class="mini" title="Stopp" @click=${()=>this._call("cover","stop_cover",t)}>■</button>
          <button class="mini" title="Schließen" @click=${()=>this._call("cover","close_cover",t)}>▼</button>
        </div>
      </div>
      ${typeof n=="number"?V`<input type="range" min="0" max="100" .value=${String(n)} @change=${i=>this._call("cover","set_cover_position",t,{position:Number(i.target.value)})} />`:X}
    </div>`}_climate(t){let e=this.hass.states[t],n=e.attributes||{},i=n.temperature,r=n.target_temp_step||.5,o=n.hvac_action==="heating";return V`<div class="row">
      <div class="line">
        <button class="ic ${o?"on":""}" style=${o?"background:#ff9e64;box-shadow:0 0 14px #ff9e64":""} @click=${()=>tn(this,t)}>${zt("sun",18)}</button>
        <div class="nm" @click=${()=>tn(this,t)}>
          <b>${this._name(t)}</b>
          <small>${typeof n.current_temperature=="number"?`ist ${n.current_temperature} \xB0C \xB7 `:""}${o?"heizt":e.state}</small>
        </div>
        ${typeof i=="number"?V`<div class="btns">
              <button class="mini" @click=${()=>this._call("climate","set_temperature",t,{temperature:Math.round((i-r)*10)/10})}>−</button>
              <span class="val" style="min-width:46px;text-align:center;align-self:center">${i} °</span>
              <button class="mini" @click=${()=>this._call("climate","set_temperature",t,{temperature:Math.round((i+r)*10)/10})}>+</button>
            </div>`:X}
      </div>
    </div>`}_media(t){let e=this.hass.states[t],n=e.attributes||{},i=e.state==="playing",r=[n.media_artist,n.media_title].filter(Boolean).join(" \u2013 ");return V`<div class="row">
      <div class="line">
        <button class="ic ${i?"on":""}" style=${i?"background:#2ac3de;box-shadow:0 0 14px #2ac3de":""} @click=${()=>this._call("media_player","media_play_pause",t)}>
          ${i?V`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>`:V`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>`}
        </button>
        <div class="nm" @click=${()=>tn(this,t)}><b>${this._name(t)}</b><small>${r||Pn(this.hass,t)}</small></div>
      </div>
      ${typeof n.volume_level=="number"?V`<input type="range" min="0" max="100" .value=${String(Math.round(n.volume_level*100))}
            @change=${o=>this._call("media_player","volume_set",t,{volume_level:Number(o.target.value)/100})} />`:X}
    </div>`}_toggleRow(t){let e=me(this.hass,t),n=Ee(t),i=n==="lock"?e?"lock":"unlock":"toggle";return V`<div class="row ${Mi(this.hass,t)?"unav":""}">
      <div class="line">
        <div class="nm" @click=${()=>tn(this,t)}><b>${this._name(t)}</b><small>${Pn(this.hass,t)}</small></div>
        <button class="sw2 ${e?"on":""}" @click=${()=>this._call(n==="lock"?"lock":"homeassistant",i,t)}></button>
      </div>
    </div>`}_sensorText(t){let e=this.hass.states[t];return Ee(t)==="binary_sensor"&&Wv.has(e.attributes?.device_class)?e.state==="on"?"erkannt":"frei":Pn(this.hass,t)}};_e(ao,"properties",{hass:{attribute:!1},floor:{attribute:!1},room:{attribute:!1},overlay:{type:Boolean,reflect:!0}}),_e(ao,"styles",[gr,Re`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 0;
        background: var(--p3d-panel);
        color: var(--p3d-text);
        font-family: var(--p3d-font, system-ui, sans-serif);
        font-size: 13.5px;
        animation: slide 0.22s ease-out;
      }
      :host([overlay]) {
        border-radius: 14px;
        border: 1px solid var(--p3d-border);
        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
        background: color-mix(in srgb, var(--p3d-panel) 94%, transparent);
        backdrop-filter: blur(12px);
        overflow: hidden;
      }
      @keyframes slide {
        from {
          transform: translateX(24px);
          opacity: 0;
        }
      }
      .head {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px 14px 12px;
        border-bottom: 1px solid var(--p3d-border);
      }
      .head .sw {
        width: 12px;
        height: 12px;
        border-radius: 4px;
        flex: none;
      }
      .head .t {
        flex: 1;
        min-width: 0;
      }
      .head b {
        display: block;
        font-size: 16px;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .head small {
        display: block;
        color: var(--p3d-muted);
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .x {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        border: 0;
        background: none;
        color: var(--p3d-muted);
        display: grid;
        place-items: center;
      }
      .x:hover {
        background: var(--p3d-panel-2);
        color: var(--p3d-text);
      }
      .body {
        overflow: auto;
        flex: 1;
        padding: 12px 14px 18px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 9px;
        border-radius: 99px;
        font-size: 11.5px;
        font-weight: 650;
        background: var(--p3d-panel-2);
        color: var(--p3d-muted);
      }
      .badge.on {
        background: color-mix(in srgb, #45d3c5 20%, transparent);
        color: #45d3c5;
      }
      .badge.open {
        background: var(--p3d-warn-bg);
        color: var(--p3d-warn);
      }
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
        gap: 8px;
      }
      .stat {
        background: var(--p3d-panel-2);
        border-radius: 11px;
        padding: 9px 11px;
        display: flex;
        flex-direction: column;
        cursor: pointer;
      }
      .stat b {
        font-size: 20px;
        letter-spacing: -0.02em;
        line-height: 1.15;
        white-space: nowrap;
      }
      .stat b small {
        font-size: 12px;
        font-weight: 600;
        color: var(--p3d-muted);
        margin-left: 2px;
      }
      .stat span {
        font-size: 11.5px;
        color: var(--p3d-muted);
      }
      h5 {
        margin: 0 0 6px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        color: var(--p3d-muted);
        display: flex;
        justify-content: space-between;
      }
      .rows {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .row {
        background: var(--p3d-panel-2);
        border-radius: 11px;
        padding: 9px 11px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .ic {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        display: grid;
        place-items: center;
        flex: none;
        background: var(--p3d-panel);
        color: var(--p3d-muted);
        border: 0;
        transition: background 0.15s, color 0.15s, box-shadow 0.15s;
      }
      .ic.on {
        color: #13141c;
      }
      .nm {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        cursor: pointer;
      }
      .nm b {
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .nm small {
        color: var(--p3d-muted);
        font-size: 12px;
      }
      .val {
        font-weight: 650;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      /* Kippschalter */
      .sw2 {
        position: relative;
        width: 42px;
        height: 24px;
        flex: none;
        border-radius: 99px;
        border: 0;
        background: var(--p3d-border);
        transition: background 0.15s;
        padding: 0;
      }
      .sw2::after {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        transition: transform 0.15s;
      }
      .sw2.on {
        background: var(--p3d-accent);
      }
      .sw2.on::after {
        transform: translateX(18px);
      }
      input[type='range'] {
        margin: 0;
        height: 18px;
      }
      .btns {
        display: flex;
        gap: 4px;
      }
      .mini {
        width: 32px;
        height: 30px;
        border-radius: 8px;
        border: 1px solid var(--p3d-border);
        background: var(--p3d-panel);
        display: grid;
        place-items: center;
        font-weight: 700;
        font-size: 14px;
      }
      .mini:hover {
        border-color: var(--p3d-accent);
        color: var(--p3d-accent);
      }
      .grid2x {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .chipx {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        background: var(--p3d-panel-2);
        border-radius: 10px;
        padding: 8px 10px;
        cursor: pointer;
        min-width: 0;
      }
      .chipx span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 12.5px;
      }
      .empty {
        color: var(--p3d-muted);
        line-height: 1.5;
        padding: 10px 2px;
      }
      .unav {
        opacity: 0.5;
      }
    `]);customElements.get("p3d-roompanel")||customElements.define("p3d-roompanel",ao);function Jf(s){if(!s||typeof s!="object")throw new Error("Keine g\xFCltige JSON-Datei.");let t=s.images&&typeof s.images=="object"?s.images:{},e=n=>n&&Array.isArray(n.floors)&&(n.version===1||n.settings);if(s.format==="neonplan3d-backup"&&e(s.building)){let n=[{name:s.main?.name||"NeonPlan",building:s.building}];for(let i of s.plans||[])e(i.building)&&n.push({name:i.name||"NeonPlan",building:i.building});return{buildings:n,images:t}}if(s.format==="neonplan3d"&&e(s.building))return{buildings:[{name:"NeonPlan",building:s.building}],images:t};if(typeof s.key=="string"&&s.key.startsWith("neonplan3d")&&e(s.data))return{buildings:[{name:"NeonPlan",building:s.data}],images:t};if(e(s))return{buildings:[{name:"NeonPlan",building:s}],images:t};throw new Error("Das ist keine NeonPlan-3D-Datei (erwartet: Export, Vollbackup oder .storage/neonplan3d.building).")}var qv={lamp_ceiling:["ceiling",null],lamp_panel:["ceiling",null],lamp_fan:["ceiling",null],lamp_downlight:["spot",null],lamp_spot:["spot",null],lamp_pendant:["pendant",1.6],lamp_floor:["floor_lamp",0],lamp_uplight:["floor_lamp",0],lamp_table:["table_lamp",.75],lamp_wall:["bulb",1.8],led_strip:["strip",.05],lamp_bollard:["bulb",0],lamp_garden:["bulb",0],sofa:["sofa",0],sofa_l:["sofa_l_left",0],sofa_u:["sofa_l_left",0],armchair:["armchair",0],stool:["box",0],coffee_table:["coffee_table",0],tv_board:["sideboard",0],tv_wall:["tv",1],sideboard:["sideboard",0],nightstand:["nightstand",0],dresser:["dresser",0],shelf:["shelf",0],plant:["plant",0],rug:["rug",0],table:["table",0],table_round:["round_table",0],chair:["chair",0],bar_stool:["chair",0],office_chair:["office_chair",0],bench:["box",0],corner_bench:["box",0],kitchen:["kitchen",0],island:["kitchen",0],worktop:["kitchen",0],sink:["kitchen",0],stove:["kitchen",0],dishwasher:["kitchen",0],kitchen_wall:["kitchen_wall",1.45],kitchen_tall:["wardrobe",0],fridge:["fridge",0],fridge_smart:["fridge",0],bed:["bed",0],bunk_bed:["bed",0],wardrobe:["wardrobe",0],tall_cabinet:["wardrobe",0],coat_rack:["wardrobe",0],bathtub:["bathtub",0],shower:["shower",0],wc:["toilet",0],washbasin:["sink",0],desk:["desk",0],washer:["washer",0],dryer:["washer",0],monitor:["monitor",.75],mirror:["wall_mirror",.9],aquarium:["aquarium",0],side_table:["side_table",0],picture:["picture",1.3],radiator:["radiator",.12],towel_radiator:["towel_radiator",.2],piano:["piano",0],solar_panel:["solar",0],pv_panel:["solar",0]},Yv=new Set(["light"]),Ei=s=>typeof s=="string"&&s&&s!=="none"?s:null;function jf(s,{name:t="NeonPlan",hass:e=null,backgrounds:n={}}={}){let i=Qr(t);i.floors=[];let r=s.settings||{},o=fe(r.wall_interior,.12),a={rooms:0,items:0,openings:0,skipped:[]};for(let l of s.floors||[]){let h=ii(l.name||"Etage",fe(l.elevation,0));h.wall_height=fe(l.height,2.5),h.wall_thickness=o;let c=new Map;(l.rooms||[]).forEach((p,_)=>{if(!Array.isArray(p.points)||p.points.length<3)return;let g={id:Kf(p.id,"room"),name:p.name||`Raum ${_+1}`,points:p.points.map(([m,y])=>[pt(fe(m,0)),pt(fe(y,0))]),color:Jr[_%8].value,area_id:p.area_id||null,presence:null,kind:"room"};c.set(p.id,g),h.rooms.push(g),a.rooms++});let u={terrace:"terrace",balcony:"balcony",lawn:"garden"},d={terrace:"Terrasse",balcony:"Balkon",garden:"Garten"};for(let p of l.outdoor||[]){let _=u[p.type];if(!_){a.skipped.push(`Au\xDFenbereich (${p.type})`);continue}!Array.isArray(p.points)||p.points.length<3||(h.rooms.push({id:Kf(p.id,"room"),name:p.name||d[_],points:p.points.map(([g,m])=>[pt(fe(g,0)),pt(fe(m,0))]),color:_==="garden"?"#9ece6a":_==="terrace"?"#e0af68":"#7dcfff",area_id:p.area_id||null,presence:null,cover:null,kind:_}),a.rooms++)}for(let p of l.openings||[]){let _=c.get(p.room_id);if(!_||p.wall){a.skipped.push(p.wall?"\xD6ffnung in freistehender Wand":"\xD6ffnung ohne Raum");continue}let g=_.points.length,m=_.points[(p.edge%g+g)%g],y=_.points[(p.edge+1)%g],v=Math.hypot(y[0]-m[0],y[1]-m[1])||1,x=[(y[0]-m[0])/v,(y[1]-m[1])/v],R=Math.max(0,Math.min(v,fe(p.offset,v/2))),E=m[0]+x[0]*R,T=m[1]+x[1]*R,P=Math.atan2(x[1],x[0])*180/Math.PI,w=p.type==="window",M=fe(p.sill,0),I=!Zf(l,c,_,m,y),F=I&&h.rooms.some(ot=>(ot.kind==="terrace"||ot.kind==="balcony")&&Zf(l,new Map([[ot.id,ot]]),_,m,y)),N=w?M<.15?"window_tall":"window":p.type==="garage"?"front_door":F?"patio_door":I?"front_door":"door",B=Bn(N,pt(E),pt(T),h);B.rot=pt((P%360+360)%360,1),B.w=pt(fe(p.width,B.w)),B.h=pt(fe(p.height,B.h)),B.z=w?pt(M):0,B.d=o,B.name=w?N==="window_tall"?"Balkont\xFCr":"Fenster":p.type==="garage"?"Garagentor":Xe(N).label,B.entity=Ei(p.contact)||Ei(p.tilt),w&&Ei(p.cover)?B.cover=Ei(p.cover):B.entity||(B.entity=Ei(p.cover)),B.hinge=p.hinge==="right"?"right":"left";let K=mn(_.points),H=[-x[1],x[0]],nt=(K[0]-E)*H[0]+(K[1]-T)*H[1]>0,G=w?!0:p.swing!=="out";B.invert=nt!==G,w&&(B.open_style=N==="window_tall"?"swing":"tilt"),h.items.push(B),a.openings++}for(let p of l.furniture||[]){let _=qv[p.type];if(!_&&(a.skipped.push(p.type),!Ei(p.entity)))continue;let[g,m]=_||["box",0],y=Bn(g,pt(fe(p.x,0)),pt(fe(p.z,0)),h);y.rot=pt((fe(p.rotation,0)%360+360)%360,1),y.w=pt(fe(p.w,y.w)),y.d=pt(fe(p.d,y.d)),y.h=pt(fe(p.h,y.h)),g==="bed"&&y.w<1.3&&(y.type="bed_single");let v=typeof p.y=="number"?p.y:m;y.z=pt(v===null?Math.max(0,h.wall_height-y.h-.01):v),y.entity=Ei(p.entity),y.name=p.name||y.entity&&e?.states?.[y.entity]?.attributes?.friendly_name||Xe(g).label,y.kind==="light"&&p.glow_color&&(y.glow=p.glow_color),h.items.push(y),a.items++}for(let p of l.placements||[]){let _=Ei(p.entity_id);if(!_)continue;let g=Ee(_),m=e?.states?.[_]?.attributes?.device_class,y="device";g==="binary_sensor"&&["occupancy","presence"].includes(m)?y="presence":g==="binary_sensor"&&m==="motion"?y="motion":g==="sensor"?y="climate":Yv.has(g)&&(y="bulb");let v=Bn(y,pt(fe(p.x,0)),pt(fe(p.z,0)),h);if(v.rot=pt(fe(p.rotation,0),1),typeof p.y=="number"&&(v.z=pt(p.y)),v.entity=_,v.name=p.name||e?.states?.[_]?.attributes?.friendly_name||Xe(y).label,h.items.push(v),a.items++,y==="presence"){let x=h.rooms.find(R=>Zv([v.x,v.y],R.points));x&&!x.presence&&(x.presence=_)}}let f=l.background;if(f?.image_id&&n[f.image_id]){let p=n[f.image_id],_=fe(f.width,10);h.background={url:p.url,width:p.width,height:p.height,scale:p.width/_,x:fe(f.x,0),y:fe(f.z,0),opacity:fe(f.opacity,.5),rotation:fe(f.rotation,0),showLive:!1}}(l.walls||[]).length&&a.skipped.push(`${l.walls.length} freistehende Wand/W\xE4nde`),i.floors.push(h)}return i.floors.length||i.floors.push(ii()),i.id=je("plan"),{plan:si(i),stats:a}}function Qf(s){let t={};for(let e of s.skipped)t[e]=(t[e]||0)+1;return Object.entries(t).map(([e,n])=>n>1?`${n}\xD7 ${e}`:e).join(", ")}function Zf(s,t,e,n,i){let r=[(n[0]+i[0])/2,(n[1]+i[1])/2];for(let o of t.values()){if(o===e)continue;let a=o.points;for(let l=0;l<a.length;l++){let h=a[l],c=a[(l+1)%a.length],u=c[0]-h[0],d=c[1]-h[1],f=u*u+d*d||1e-9,p=Math.max(0,Math.min(1,((r[0]-h[0])*u+(r[1]-h[1])*d)/f));if(Math.hypot(r[0]-(h[0]+p*u),r[1]-(h[1]+p*d))<.2)return!0}}return!1}function Zv([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[o,a]=e[i],[l,h]=e[r];a>t!=h>t&&s<(l-o)*(t-a)/(h-a)+o&&(n=!n)}return n}var fe=(s,t)=>typeof s=="number"&&Number.isFinite(s)?s:t,Kf=(s,t)=>typeof s=="string"&&/^[A-Za-z0-9_\-.]{1,64}$/.test(s)?s:je(t);var rs=Math.PI/180,lo=class extends Se{constructor(){super(),this.mode="edit",this.tool="select",this.theme="neon",this._view={s:60,tx:40,ty:40},this._draft=null,this._drag=null,this._pointers=new Map,this._fitted=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(()=>{!this._fitted||!this._userView?this.fit():this.requestUpdate()}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}shouldUpdate(t){if(t.size===1&&t.has("hass")){let e=t.get("hass");if(!e||!this.floor)return!0;if(this.mode!=="live")return!1;let n=this.hass?.states||{},i=e.states||{};if(n===i)return!1;for(let r of this.floor.rooms)if(r.presence&&n[r.presence]!==i[r.presence]||r.cover&&n[r.cover]!==i[r.cover])return!0;for(let r of this.floor.items)if(r.entity&&n[r.entity]!==i[r.entity]||r.cover&&n[r.cover]!==i[r.cover])return!0;return!1}return!0}updated(t){t.has("floor")&&this.floor&&this._fitted!==this.floor.id&&(this._userView=!1,this.fit()),t.has("tool")&&this.tool!=="poly"&&this.tool!=="calibrate"&&(this._draft=null)}fit(t=!1){if(!this.floor)return;let e=this._viewFor(eo(this.floor),40);e&&(t?this._animateView(e):this._view=e,this._fitted=this.floor.id)}_viewFor(t,e){let n=this.clientWidth,i=this.clientHeight;if(!n||!i)return null;let r=Math.max(1,t.maxX-t.minX),o=Math.max(1,t.maxY-t.minY),a=Math.max(8,Math.min(400,Math.min((n-e*2)/r,(i-e*2)/o)));return{s:a,tx:(n-r*a)/2-t.minX*a,ty:(i-o*a)/2-t.minY*a}}focusRoom(t){if(!t){this._userView=!1,this.fit(!0);return}let e=t.points.map(o=>o[0]),n=t.points.map(o=>o[1]),i=.4,r=this._viewFor({minX:Math.min(...e)-i,maxX:Math.max(...e)+i,minY:Math.min(...n)-i,maxY:Math.max(...n)+i},50);r&&(this._userView=!0,this._animateView(r),this._flash=t.id,clearTimeout(this._flashT),this._flashT=setTimeout(()=>{this._flash=null,this.requestUpdate()},1400))}_animateView(t){cancelAnimationFrame(this._viewAnim);let e={...this._view},n=null,i=this.renderRoot.querySelector("g.world"),r=o=>{n??=o;let a=Math.min(1,(o-n)/520),l=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2,h=e.s*Math.pow(t.s/e.s,l),c=this.clientWidth/2,u=this.clientHeight/2,d=(c-e.tx)/e.s+((c-t.tx)/t.s-(c-e.tx)/e.s)*l,f=(u-e.ty)/e.s+((u-t.ty)/t.s-(u-e.ty)/e.s)*l,p={s:h,tx:c-d*h,ty:u-f*h};a<1&&i?.isConnected?(i.setAttribute("transform",`translate(${p.tx} ${p.ty}) scale(${p.s})`),this._viewAnim=requestAnimationFrame(r)):(this._view=a<1?p:t,a<1&&(this._viewAnim=requestAnimationFrame(r)))};this._viewAnim=requestAnimationFrame(r)}zoomBy(t,e=this.clientWidth/2,n=this.clientHeight/2){this._userView=!0;let i=this._view,r=Math.max(6,Math.min(600,i.s*t)),o=r/i.s;this._view={s:r,tx:e-(e-i.tx)*o,ty:n-(n-i.ty)*o}}_toPlan(t){let e=this.getBoundingClientRect(),n=this._view;return[(t.clientX-e.left-n.tx)/n.s,(t.clientY-e.top-n.ty)/n.s]}get _grid(){return this.plan?.settings?.grid??.1}_snapPt(t,e,{vertices:n=!0}={}){if(e?.altKey)return t.map(i=>pt(i,3));if(n&&this.floor){let i=10/this._view.s,r=null;for(let o of this.floor.rooms)for(let a of o.points){if(this._drag?.room===o&&this._drag.vertex!==void 0)continue;let l=Math.hypot(a[0]-t[0],a[1]-t[1]);l<i&&(!r||l<r.d)&&(r={q:a,d:l})}if(r)return[...r.q]}return[pt(ri(t[0],this._grid),3),pt(ri(t[1],this._grid),3)]}_emit(t,e={}){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_changed(t=!0){this._emit("plan-change",{commit:t}),this.requestUpdate()}_onWheel(t){t.preventDefault();let e=this.getBoundingClientRect();this.zoomBy(Math.exp(-t.deltaY*.0015),t.clientX-e.left,t.clientY-e.top)}_hit(t){let e=t.composedPath();for(let n of e)if(n.dataset){if(n.dataset.handle)return{handle:n.dataset.handle,index:Number(n.dataset.index??-1)};if(n.dataset.item)return{item:n.dataset.item};if(n.dataset.room)return{room:n.dataset.room};if(n===this)break}return{}}_onDown(t){if(this._downHit=this._hit(t),t.currentTarget?.setPointerCapture?.(t.pointerId),this._pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this._pointers.size===2){this._drag={pinch:!0,...this._pinchState()};return}let e=this._toPlan(t),n=this._view;if(this._downAt={x:t.clientX,y:t.clientY,t:performance.now(),button:t.button},t.button===1||this.tool==="pan"||t.button===0&&t.shiftKey&&t.ctrlKey){this._drag={pan:!0,x:t.clientX,y:t.clientY,tx:n.tx,ty:n.ty};return}if(this.mode==="live"){this._drag={pan:!0,x:t.clientX,y:t.clientY,tx:n.tx,ty:n.ty,maybeTap:!0};return}let i=this.floor;if(!i)return;switch(this.tool){case"rect":{let a=this._snapPt(e,t);this._drag={rect:!0,a},this._draft={rect:[a,a]};return}case"poly":case"calibrate":{let a=this.tool==="calibrate"?e:this._snapPt(e,t),l=this._draft?.points||[];if(this.tool==="poly"&&l.length>=3&&Math.hypot(a[0]-l[0][0],a[1]-l[0][1])<12/n.s){this._finishPoly();return}if(this._draft={points:[...l,a],cursor:a},this.tool==="calibrate"&&this._draft.points.length===2){let[h,c]=this._draft.points;this._emit("calibrate",{distance:Math.hypot(c[0]-h[0],c[1]-h[1])}),this._draft=null}return}case"place":{if(!this.placeType)return;let a=this._snapPt(e,t,{vertices:!1}),l=Bn(this.placeType,a[0],a[1],i);this._snapOpening(l),i.items.push(l),this._emit("select",{type:"item",id:l.id}),this._changed(),t.shiftKey||this._emit("tool",{tool:"select"});return}default:break}let r=this._downHit,o=this.selection;if(r.handle){if(r.handle==="vertex"||r.handle==="mid"){let l=i.rooms.find(c=>c.id===o?.id);if(!l)return;let h=r.index;if(r.handle==="mid"){let c=l.points[h],u=l.points[(h+1)%l.points.length];l.points.splice(h+1,0,[pt((c[0]+u[0])/2),pt((c[1]+u[1])/2)]),h+=1}this._drag={room:l,vertex:h,moved:!1};return}let a=i.items.find(l=>l.id===o?.id);if(a&&(r.handle==="cvertex"||r.handle==="cmid")){let l=r.index;if(r.handle==="cmid"){let h=a.pts[l],c=a.pts[l+1];a.pts.splice(l+1,0,[pt((h[0]+c[0])/2),pt((h[1]+c[1])/2)]),l+=1}this._drag={chain:a,cvertex:l,moved:!1};return}a&&(this._drag={item:a,handle:r.handle,moved:!1});return}if(r.item){let a=i.items.find(l=>l.id===r.item);this._emit("select",{type:"item",id:a.id}),this._drag={item:a,offset:[e[0]-a.x,e[1]-a.y],moved:!1};return}if(r.room){let a=i.rooms.find(l=>l.id===r.room);this._emit("select",{type:"room",id:a.id}),this._drag={room:a,start:e,orig:a.points.map(l=>[...l]),moved:!1,withItems:t.ctrlKey||t.metaKey},this._drag.withItems&&(this._drag.items=i.items.filter(l=>Be([l.x,l.y],a.points)).map(l=>({i:l,x:l.x,y:l.y})));return}this._emit("select",null),this._drag={pan:!0,x:t.clientX,y:t.clientY,tx:n.tx,ty:n.ty}}_pinchState(){let[t,e]=[...this._pointers.values()],n=this.getBoundingClientRect();return{dist:Math.hypot(t.x-e.x,t.y-e.y),cx:(t.x+e.x)/2-n.left,cy:(t.y+e.y)/2-n.top,view:{...this._view}}}_onMove(t){this._pointers.has(t.pointerId)&&this._pointers.set(t.pointerId,{x:t.clientX,y:t.clientY});let e=this._toPlan(t),n=this._drag;if(!n){(this.tool==="poly"||this.tool==="calibrate")&&this._draft?.points&&(this._draft={...this._draft,cursor:this.tool==="poly"?this._snapPt(e,t):e}),this.tool==="place"&&(this._hover=this._snapPt(e,t,{vertices:!1}));return}if(n.pinch&&this._pointers.size>=2){this._userView=!0;let i=this._pinchState(),r=i.dist/Math.max(1,n.dist),o=Math.max(6,Math.min(600,n.view.s*r)),a=o/n.view.s;this._view={s:o,tx:i.cx-(n.cx-n.view.tx)*a,ty:i.cy-(n.cy-n.view.ty)*a};return}if(n.pan){Math.hypot(t.clientX-n.x,t.clientY-n.y)>5&&(n.maybeTap=!1,this._userView=!0),this._view={...this._view,tx:n.tx+t.clientX-n.x,ty:n.ty+t.clientY-n.y};return}if(n.rect){this._draft={rect:[n.a,this._snapPt(e,t)]};return}if(n.chain){let i=this._snapPt(e,t,{vertices:!1}),r=n.chain,o=-r.rot*rs,a=i[0]-r.x,l=i[1]-r.y;r.pts[n.cvertex]=[pt(a*Math.cos(o)-l*Math.sin(o)),pt(a*Math.sin(o)+l*Math.cos(o))],n.moved=!0,this._changed(!1);return}if(n.vertex!==void 0){n.room.points[n.vertex]=this._snapPt(e,t),n.moved=!0,this._changed(!1);return}if(n.room){let i=ri(e[0]-n.start[0],t.altKey?0:this._grid),r=ri(e[1]-n.start[1],t.altKey?0:this._grid);n.room.points=n.orig.map(([o,a])=>[pt(o+i),pt(a+r)]);for(let o of n.items||[])o.i.x=pt(o.x+i),o.i.y=pt(o.y+r);n.moved=!0,this._changed(!1);return}if(n.item){let i=n.item;if(n.handle){if(n.handle==="rotate"){let r=Math.atan2(e[1]-i.y,e[0]-i.x)/rs+90;t.altKey||(r=Math.round(r/15)*15),i.rot=(r%360+360)%360}else if(n.handle==="resize"){let r=-i.rot*rs,o=(e[0]-i.x)*Math.cos(r)-(e[1]-i.y)*Math.sin(r),a=(e[0]-i.x)*Math.sin(r)+(e[1]-i.y)*Math.cos(r),l=t.altKey?0:.05;i.w=Math.max(.05,pt(ri(Math.abs(o)*2,l))),i.kind!=="window"&&i.kind!=="door"&&(i.d=Math.max(.02,pt(ri(Math.abs(a)*2,l))))}}else{let r=t.altKey?0:Math.min(this._grid,.05);i.x=pt(ri(e[0]-n.offset[0],r)),i.y=pt(ri(e[1]-n.offset[1],r)),this._snapOpening(i)}n.moved=!0,this._changed(!1)}}_onUp(t){this._pointers.delete(t.pointerId);let e=this._drag;if(this._drag=null,!!e&&!e.pinch){if(e.rect){let[n,i]=this._draft?.rect||[];if(this._draft=null,n&&Math.abs(i[0]-n[0])>.2&&Math.abs(i[1]-n[1])>.2){let r=Math.min(n[0],i[0]),o=Math.max(n[0],i[0]),a=Math.min(n[1],i[1]),l=Math.max(n[1],i[1]),h=$h([[r,a],[o,a],[o,l],[r,l]],`Raum ${this.floor.rooms.length+1}`);this.floor.rooms.push(h),this._emit("select",{type:"room",id:h.id}),this._changed()}return}if(e.pan&&e.maybeTap&&this.mode==="live"){let n=performance.now()-(this._downAt?.t||0),i=this._downHit||{},r=null;if(i.item){let o=this.floor.items.find(a=>a.id===i.item);r=o?{type:"item",id:o.id,entity:o.entity}:null}else if(i.room){let o=this.floor.rooms.find(a=>a.id===i.room);r=o?{type:"room",id:o.id,entity:o.presence}:null}this._emit("pick",{target:r,mode:this._downAt?.button===2||n>550?"hold":"tap"});return}e.chain&&e.moved&&Xa(e.chain),e.moved&&this._changed(!0)}}_finishPoly(){let t=(this._draft?.points||[]).filter((n,i,r)=>i===0||Math.hypot(n[0]-r[i-1][0],n[1]-r[i-1][1])>.02);if(t.length>3&&Math.hypot(t[0][0]-t.at(-1)[0],t[0][1]-t.at(-1)[1])<.02&&t.pop(),this._draft=null,t.length<3||Math.abs(ts(t))<.05)return;let e=$h(t,`Raum ${this.floor.rooms.length+1}`);this.floor.rooms.push(e),this._emit("select",{type:"room",id:e.id}),this._changed()}_snapOpening(t){if(t.kind!=="window"&&t.kind!=="door")return;let e=kf(this.floor,[t.x,t.y],.45);if(!e)return;t.x=pt(e.point[0]),t.y=pt(e.point[1]);let n=e.angle;Math.abs((t.rot-n+540)%360-180)<90&&(n+=180),t.rot=Math.round((n%360+360)%360*10)/10}finishDraft(){this.tool==="poly"&&this._finishPoly()}cancelDraft(){this._draft=null}render(){let t=this.floor,e=this._view,n=this._hint();return V`
      <svg
        @pointerdown=${this._onDown}
        @pointermove=${this._onMove}
        @pointerup=${this._onUp}
        @pointercancel=${this._onUp}
        @wheel=${this._onWheel}
        @dblclick=${()=>this.tool==="poly"&&this._finishPoly()}
        @contextmenu=${i=>i.preventDefault()}
      >
        <defs>
          <pattern id="g-minor" width=${this._grid*e.s} height=${this._grid*e.s} patternUnits="userSpaceOnUse" x=${e.tx} y=${e.ty}>
            <path d="M ${this._grid*e.s} 0 L 0 0 0 ${this._grid*e.s}" fill="none" stroke=${this.theme==="day"?"#d5dae5":"#1c2030"} stroke-width="1" />
          </pattern>
          <pattern id="g-major" width=${e.s} height=${e.s} patternUnits="userSpaceOnUse" x=${e.tx} y=${e.ty}>
            ${this._grid*e.s>=6?rt`<rect width=${e.s} height=${e.s} fill="url(#g-minor)" />`:X}
            <path d="M ${e.s} 0 L 0 0 0 ${e.s}" fill="none" stroke=${this.theme==="day"?"#c2c9d8":"#252a3b"} stroke-width="1" />
          </pattern>
          <pattern id="p-terrace" width="1.2" height="0.14" patternUnits="userSpaceOnUse">
            <rect width="1.2" height="0.14" fill="#a07850" fill-opacity="0.22" />
            <path d="M 0 0.139 H 1.2 M 0.75 0 V 0.14" stroke="#a07850" stroke-opacity="0.7" stroke-width="0.012" />
          </pattern>
          <pattern id="p-garden" width="0.3" height="0.3" patternUnits="userSpaceOnUse">
            <rect width="0.3" height="0.3" fill="#5f8f4e" fill-opacity="0.2" />
            <path d="M 0.05 0.12 l 0.02 -0.06 M 0.09 0.13 l -0.01 -0.07 M 0.2 0.27 l 0.02 -0.06 M 0.24 0.28 l -0.01 -0.07" stroke="#7fb55c" stroke-opacity="0.75" stroke-width="0.012" stroke-linecap="round" />
          </pattern>
          <pattern id="p-balcony" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
            <rect width="0.5" height="0.5" fill="#8a90a2" fill-opacity="0.15" />
            <path d="M 0.5 0 V 0.5 H 0" fill="none" stroke="#8a90a2" stroke-opacity="0.55" stroke-width="0.012" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0" stop-color="#fff" stop-opacity="1" />
            <stop offset="1" stop-color="#fff" stop-opacity="0" />
          </radialGradient>
        </defs>
        ${this.mode==="edit"&&e.s>=10?rt`<rect width="100%" height="100%" fill="url(#g-major)" />`:X}
        ${t?rt`<g class="world" transform="translate(${e.tx} ${e.ty}) scale(${e.s})">
              ${this._renderBackground(t)}
              ${t.rooms.map(i=>this._renderRoom(i))}
              ${this._renderWalls(t)}
              ${this.mode==="live"?this._renderGlows(t):X}
              ${Kv(t.items,this.selection?.id).map(i=>this._renderItem(i))}
              ${this.mode==="edit"?t.items.map(i=>this._renderItemLabel(i)):X}
              ${this.mode==="live"?this._renderPeople(t):X}
              ${t.rooms.map(i=>this._renderRoomLabel(i))}
              ${this._renderSelection(t)}
              ${this._renderDraft()}
            </g>`:X}
      </svg>
      ${n?V`<div class="hint">${n}</div>`:X}
      <button class="fitbtn" title="Einpassen (F)" @click=${()=>{this._userView=!1,this.fit()}}>Einpassen</button>
    `}_hint(){if(this.mode!=="edit")return"";switch(this.tool){case"rect":return"Rechteck aufziehen \xB7 Alt = ohne Raster";case"poly":return this._draft?.points?.length?"Klicken = Punkt \xB7 Startpunkt / Enter / Doppelklick = fertig \xB7 Esc = abbrechen":"Ersten Eckpunkt klicken";case"place":return`${Xe(this.placeType)?.label||""} platzieren \xB7 Shift = mehrere`;case"calibrate":return this._draft?.points?.length?"Zweiten Punkt klicken":"Ma\xDFstab: Anfang einer bekannten Strecke klicken";default:return""}}_renderBackground(t){let e=t.background;if(!e?.url||!e.width||!e.scale||e.hidden)return X;if(this.mode==="live"&&!e.showLive)return X;let n=e.width/e.scale,i=e.height/e.scale,r=e.x||0,o=e.y||0;return rt`<image href=${e.url} x=${r} y=${o} width=${n} height=${i} opacity=${e.opacity??.5}
      transform="rotate(${e.rotation||0} ${r+n/2} ${o+i/2})" preserveAspectRatio="none" style="pointer-events:none" />`}_roomFill(t){if(!(this.mode==="live"))return{fill:t.color,op:.13};let n=!!this.plan?.settings?.colored_floors,i=t.presence&&me(this.hass,t.presence),r=0,o=[0,0,0],a=0;for(let h of this.floor.items){if(h.kind!=="light"||!h.entity||!Be([h.x,h.y],t.points))continue;let c=In(this.hass,h.entity,h.glow);if(c.on){r++,a=Math.max(a,c.level);for(let u=0;u<3;u++)o[u]+=c.rgb[u]}}return r?{fill:ir(o.map(h=>h/r)),op:.1+.12*a}:{fill:n?t.color:this.theme==="day"?"#8a90a2":"#7aa2f7",op:i?.16:n?.06:.045}}_renderRoom(t){let e=t.points.map(l=>l.join(",")).join(" "),n=this.selection?.type==="room"&&this.selection.id===t.id,i=Qe(t),r=this._flash===t.id;if(i.outdoor){let l=this.mode==="live"?this._roomFill(t):null;return rt`<g data-room=${t.id} style="cursor:${this.mode==="edit"&&this.tool==="select"?"move":"default"}">
        <polygon data-room=${t.id} points=${e} fill="url(#p-${i.id})" />
        ${l&&l.op>.09?rt`<polygon points=${e} fill=${l.fill} fill-opacity=${l.op} style="pointer-events:none" />`:X}
        <polygon points=${e} fill="none" stroke=${r?"#2ec4b0":n?t.color:i.floor} stroke-opacity=${n||r?1:.8} stroke-width=${r?3:n?2:1.2}
          stroke-dasharray=${n||r?"none":"5 4"} vector-effect="non-scaling-stroke" style="pointer-events:none" />
      </g>`}let o=this._roomFill(t),a=this.mode==="live"&&!this.plan?.settings?.colored_floors?"#3a4160":t.color;return rt`<polygon data-room=${t.id} points=${e} fill=${o.fill} fill-opacity=${r?Math.max(o.op,.2):o.op}
      class=${r?"flash":""} stroke=${r?"#2ec4b0":a} stroke-opacity=${n||r?1:.55} stroke-width=${r?3:n?2:1} vector-effect="non-scaling-stroke"
      style="cursor:${this.mode==="edit"&&this.tool==="select"?"move":"default"}" />`}_renderRoomLabel(t){let e=mn(t.points),n=12/this._view.s;if(this._view.s<14)return X;let i=Math.abs(ts(t.points));return rt`<text class="room-label" x=${e[0]} y=${e[1]} text-anchor="middle" font-size=${n} stroke-width=${3/this._view.s}>
      <tspan x=${e[0]} dy="0">${t.name}</tspan>
      ${this.mode==="edit"?rt`<tspan x=${e[0]} dy=${n*1.25} fill-opacity="0.6" font-size=${n*.85}>${i.toFixed(1)} m²</tspan>`:X}
    </text>`}_renderWalls(t){let e=t.wall_thickness,n=this.theme==="day"?"#5b6577":"#3a4160",i=this.theme==="day"?"#8a90a2":"#7dcfff";return rt`<g style="pointer-events:none">${nr(t).map(r=>rt`<line x1=${r.a[0]} y1=${r.a[1]} x2=${r.b[0]} y2=${r.b[1]} stroke=${n} stroke-width=${e} stroke-linecap="square" />`)}${qa(t).map(r=>rt`<line x1=${r.a[0]} y1=${r.a[1]} x2=${r.b[0]} y2=${r.b[1]} stroke=${i} stroke-opacity="0.75" stroke-width="0.05" stroke-linecap="square" />`)}</g>`}_renderGlows(t){let e=t.items.filter(r=>r.kind==="light"&&r.entity),n=[],i=[];for(let r of e){let o=In(this.hass,r.entity,r.glow);if(!o.on)continue;let a=ir(o.rgb),l=`gl-${r.id}`;i.push(rt`<radialGradient id=${l}>
        <stop offset="0" stop-color=${a} stop-opacity=${.55*o.level+.1} />
        <stop offset="0.45" stop-color=${a} stop-opacity=${.22*o.level+.04} />
        <stop offset="1" stop-color=${a} stop-opacity="0" />
      </radialGradient>`);let h=er(t,[r.x,r.y]),c=h?`url(#cl-${h.id})`:null;if(h&&!i.some(u=>u.__room===h.id)){let u=rt`<clipPath id=${`cl-${h.id}`}><polygon points=${h.points.map(d=>d.join(",")).join(" ")} /></clipPath>`;u.__room=h.id,i.push(u)}if(r.type==="strip")n.push(rt`<g clip-path=${c||X}><g transform="translate(${r.x} ${r.y}) rotate(${r.rot})">
          <ellipse cx="0" cy="0.25" rx=${r.w/2+.55} ry="0.75" fill="url(#${l})" />
        </g></g>`);else{let u=(r.type==="bulb"||r.type==="table_lamp"?1.1:1.8)+.5*o.level;n.push(rt`<circle clip-path=${c||X} cx=${r.x} cy=${r.y} r=${u} fill="url(#${l})" />`)}}return rt`<g style="pointer-events:none"><defs>${i}</defs>${n}</g>`}_renderPeople(t){let e=new Set,n=[],i=(r,o,a,l)=>{if(e.has(l))return;e.add(l);let h=.42;n.push(rt`<g transform="translate(${r} ${o+.75})" style="pointer-events:none">
        <circle r=${h*.95} fill=${a} class="pulse" />
        <circle cy=${-h*.45} r=${h*.28} fill=${a} />
        <path d="M ${-h*.5} ${h*.55} Q 0 ${-h*.25} ${h*.5} ${h*.55} Z" fill=${a} />
      </g>`)};for(let r of t.rooms)if(r.presence&&me(this.hass,r.presence)){let o=mn(r.points);i(o[0],o[1],"#73daca",r.id)}for(let r of t.items){if(r.kind!=="sensor"||r.show!=="person"||!r.entity||!me(this.hass,r.entity))continue;let o=er(t,[r.x,r.y]),a=o?mn(o.points):[r.x,r.y];i(a[0],a[1],"#73daca",o?.id||r.id)}return n}_renderItem(t){let e=this.mode==="live",n=this._view.s,i=t.color||"#8a90a2",r=e&&Mi(this.hass,t.entity),o=1,a=e?t.entity?"pointer":"default":this.tool==="select"?"move":"default",l;switch(t.kind){case"light":{let h=e?In(this.hass,t.entity,t.glow):{on:!1,rgb:[.85,.86,.91],level:0},c=h.on?ir(h.rgb):e?"#3a3f55":"#d8dce8";if(t.type==="chain"){let u=t.pts||[],d=u.map(_=>_.join(",")).join(" "),f=[];for(let _=1;_<u.length;_++){let[g,m]=u[_-1],[y,v]=u[_],x=Math.max(1,Math.round(Math.hypot(y-g,v-m)/.15));for(let R=_===1?0:1;R<=x;R++)f.push([g+(y-g)*R/x,m+(v-m)*R/x])}let p=h.on;l=rt`<polyline points=${d} fill="none" stroke="transparent" stroke-width="14" vector-effect="non-scaling-stroke" />
            ${p?rt`<polyline points=${d} fill="none" stroke=${c} stroke-opacity="0.35" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />`:X}
            <polyline points=${d} fill="none" stroke=${p?c:"#8a90a2"} stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
            ${f.map(([_,g])=>rt`<circle cx=${_} cy=${g} r="0.03" fill=${p?"#fff8e6":e?"#3a3f55":"#d8dce8"} />`)}`}else if(t.type==="strip")l=rt`<rect x=${-t.w/2} y=${-Math.max(t.d,.04)/2} width=${t.w} height=${Math.max(t.d,.04)} rx="0.02"
            fill=${c} stroke=${h.on?c:"#8a90a2"} stroke-width=${o} vector-effect="non-scaling-stroke" />`;else{let u=Math.max(t.w/2,.11);l=rt`
            <circle r=${u} fill=${h.on?c:this.theme==="day"?"#ffffff":"#1f2335"} stroke=${h.on?c:"#8a90a2"} stroke-width=${1.2} vector-effect="non-scaling-stroke" />
            <path d="M ${-u*.55} 0 H ${u*.55} M 0 ${-u*.55} V ${u*.55}" stroke=${h.on?"#13141c":"#8a90a2"} stroke-width="1" vector-effect="non-scaling-stroke" />`}break}case"window":{let h=e&&me(this.hass,t.entity),c=h?"#ff9e64":i,u=Math.max(t.d,.08),d=Ya(this.floor,t),f=e&&d?Za(this.hass,d):0;l=rt`
          <rect x=${-t.w/2} y=${-u/2} width=${t.w} height=${u} fill=${this.theme==="day"?"#ffffff":"#13141c"} stroke=${c} stroke-width="1.3" vector-effect="non-scaling-stroke" />
          <line x1=${-t.w/2} y1="0" x2=${t.w/2} y2="0" stroke=${c} stroke-width="1.3" vector-effect="non-scaling-stroke" />
          ${f>.02?rt`<rect x=${-t.w/2} y=${-u/2} width=${t.w} height=${u} fill="#8a90a2" opacity=${.25+.7*f} />
                <line x1=${-t.w/2} y1="0" x2=${-t.w/2+t.w*f} y2="0" stroke="#c0caf5" stroke-width="2.5" vector-effect="non-scaling-stroke" />`:X}
          ${!e&&d?rt`<circle cx=${t.w/2-.08} cy="0" r="0.05" fill="#8a90a2" />`:X}
          ${h?rt`<path d="M ${-t.w/2} 0 L ${-t.w/2+.1} ${t.invert?-.35:.35} L ${t.w/2-.1} ${t.invert?-.35:.35} L ${t.w/2} 0" fill="none" stroke=${c} stroke-dasharray="3 2" stroke-width="1.2" vector-effect="non-scaling-stroke" />`:X}`;break}case"door":{if(t.type==="passage"){let R=Math.max(t.d,.08);l=rt`<rect x=${-t.w/2} y=${-R/2} width=${t.w} height=${R} fill=${this.theme==="day"?"#ffffff":"#13141c"}
            stroke=${i} stroke-opacity="0.6" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />`;break}let h=e?me(this.hass,t.entity):!0,c=t.hinge==="right"?1:-1,u=t.invert?-1:1,d=c*(t.w/2),f=t.w,p=h?80*rs:4*rs,_=d-c*f*Math.cos(p),g=u*f*Math.sin(p),m=e&&h?"#ff9e64":i,y=Math.max(t.d,.08),v=t.type==="front_door",x=t.type==="patio_door";l=rt`
          <rect x=${-t.w/2} y=${-y/2} width=${t.w} height=${y} fill=${x?"#7dcfff":this.theme==="day"?"#ffffff":"#13141c"} fill-opacity=${x?.25:1} stroke="none" />
          <line x1=${d} y1="0" x2=${_} y2=${g} stroke=${m} stroke-width=${v?3.2:2} stroke-opacity=${t.type==="door"&&e?.55:1} vector-effect="non-scaling-stroke" />
          ${e?X:rt`<path d="M ${d-c*f} 0 A ${f} ${f} 0 0 ${c*u>0?0:1} ${d} ${u*f}" fill="none" stroke=${m} stroke-opacity="0.45" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />`}`;break}case"sensor":{let h=e&&t.entity&&me(this.hass,t.entity),c=Math.max(.09,t.w/2);l=rt`
          ${h?rt`<circle r=${c*2.6} fill=${t.color} class="pulse" />`:X}
          <circle r=${c} fill=${h?t.color:this.theme==="day"?"#ffffff":"#1f2335"} stroke=${t.color} stroke-width="1.3" vector-effect="non-scaling-stroke" />
          ${e&&t.entity&&(t.show==="value"||Ee(t.entity)==="sensor")&&n>20?rt`<text class="item-label" y=${-c-4/n} text-anchor="middle" font-size=${11/n} font-weight="700">${Pn(this.hass,t.entity)}</text>`:X}`;break}default:l=this._furnitureSymbol(t,e)}return rt`<g data-item=${t.id} transform="translate(${t.x} ${t.y}) rotate(${t.rot})" style="cursor:${a}" opacity=${r?.45:1}>
      ${l}
    </g>`}_renderItemLabel(t){let e=this._view.s;if(t.kind!=="furniture"||t.type==="rug")return X;let n=Math.abs(Math.sin(t.rot*rs))>.7,i=n?t.d:t.w,r=n?t.w:t.d;if(i*e<46||r*e<16)return X;let o=Math.min(10/e,r*.4);return rt`<text class="item-label" x=${t.x} y=${t.y} text-anchor="middle" dominant-baseline="central" font-size=${o}>${t.name}</text>`}_furnitureSymbol(t,e){let n=t.w,i=t.d,r=t.color||"#8a90a2",a=this.theme!=="day"?.2:.35,l=rt`<rect x=${-n/2} y=${-i/2} width=${n} height=${i} rx=${Math.min(.04,n/8,i/8)} fill=${r} fill-opacity=${a}
      stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />`,h=(d,f,p,_)=>rt`<line x1=${d} y1=${f} x2=${p} y2=${_} stroke=${r} stroke-opacity="0.8" stroke-width="1" vector-effect="non-scaling-stroke" />`,c=(d,f,p,_,g=.25)=>rt`<rect x=${d} y=${f} width=${p} height=${_} rx="0.02" fill=${r} fill-opacity=${g} stroke=${r} stroke-opacity="0.8" stroke-width="1" vector-effect="non-scaling-stroke" />`,u=X;switch(t.type){case"sofa":case"armchair":{let d=Math.min(.18,n*.12);u=rt`${c(-n/2,-i/2,n,i*.22)}${c(-n/2,-i/2,d,i)}${c(n/2-d,-i/2,d,i)}`;break}case"bed":case"bed_single":{let d=t.type==="bed"?2:1,f=n/d-.15;u=rt`${h(-n/2,-i/2+.08,n/2,-i/2+.08)}${Array.from({length:d},(p,_)=>c(-n/2+n/d*_+.075,-i/2+.14,f,.38,.35))}${h(-n/2,-i/2+.75,n/2,-i/2+.75)}`;break}case"table":case"desk":case"coffee_table":u=c(-n/2+.05,-i/2+.05,n-.1,i-.1,.08);break;case"chair":u=c(-n/2,-i/2,n,.08);break;case"wardrobe":u=rt`${h(0,-i/2,0,i/2)}${h(-n/2,-i/2,n/2,i/2)}${h(n/2,-i/2,-n/2,i/2)}`;break;case"shelf":u=h(-n/2,0,n/2,0);break;case"tv":{let d=e&&me(this.hass,t.entity);u=rt`<rect x=${-n/2} y=${i/2-.02} width=${n} height="0.05" fill=${d?"#7aa2f7":r} />
          ${d?rt`<path d="M ${-n/2} ${i/2} L ${-n*.8} ${i/2+1.2} L ${n*.8} ${i/2+1.2} L ${n/2} ${i/2} Z" fill="#7aa2f7" fill-opacity="0.12" />`:X}`;break}case"kitchen":u=rt`${h(-n/2,i/2-.06,n/2,i/2-.06)}`;break;case"bathtub":u=rt`<rect x=${-n/2+.07} y=${-i/2+.07} width=${n-.14} height=${i-.14} rx=${Math.min(n,i)*.3} fill="#7dcfff" fill-opacity="0.15" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`;break;case"shower":u=rt`${h(-n/2,-i/2,n/2,i/2)}${h(n/2,-i/2,-n/2,i/2)}`;break;case"toilet":u=rt`${c(-n/2,-i/2,n,.18)}<ellipse cx="0" cy=${i*.12} rx=${n*.42} ry=${i*.3} fill="none" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`;break;case"sink":u=rt`<ellipse cx="0" cy="0.02" rx=${n*.35} ry=${i*.3} fill="none" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`;break;case"sofa_l":case"sofa_l_left":{let d=t.type==="sofa_l_left"?-1:1,f=Math.min(.95,i*.55,n*.45),p=[[-n/2,-i/2],[n/2,-i/2],[n/2,i/2],[n/2-f,i/2],[n/2-f,-i/2+f],[-n/2,-i/2+f]].map(([g,m])=>`${g*d},${m}`),_=d>0?n/2-.2:-n/2;return rt`<polygon points=${p.join(" ")} fill=${r} fill-opacity=${a} stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          ${c(-n/2,-i/2,n,.2)}${c(_,-i/2,.2,i)}`}case"echo_dot3":case"echo_dot4":case"echo4":case"echo_studio":{let d=Math.min(n,i)/2,f=e&&no(this.hass,t.entity);return rt`<circle r=${d} fill=${r} fill-opacity=${a+.2} stroke=${f?"#2ac3de":r} stroke-width=${f?2.5:1.1} vector-effect="non-scaling-stroke" />
          ${f?rt`<circle r=${d*2.2} fill="#2ac3de" fill-opacity="0.15" />`:X}`}case"radiator":case"towel_radiator":{let d=e&&no(this.hass,t.entity),f=d?"#ff9e64":r,p=Math.max(3,Math.round(n/.1)),_=Array.from({length:p-1},(g,m)=>h(-n/2+(m+1)*n/p,-i/2,-n/2+(m+1)*n/p,i/2));return rt`<rect x=${-n/2} y=${-i/2} width=${n} height=${i} fill=${f} fill-opacity=${d?.55:a} stroke=${f} stroke-width="1.1" vector-effect="non-scaling-stroke" />${_}
          ${d?rt`<rect x=${-n/2-.15} y=${-i/2-.15} width=${n+.3} height=${i+.3} rx="0.15" fill="#ff9e64" fill-opacity="0.12" />`:X}`}case"solar":{let d=i*Math.cos((t.tilt??30)*Math.PI/180),f=Math.max(2,Math.round(n/.17)),p=Math.max(2,Math.round(i/.17)),_=[];for(let g=1;g<f;g++)_.push(h(-n/2+g*n/f,-d/2,-n/2+g*n/f,d/2));for(let g=1;g<p;g++)_.push(h(-n/2,-d/2+g*d/p,n/2,-d/2+g*d/p));return rt`<rect x=${-n/2} y=${-d/2} width=${n} height=${d} fill=${r} fill-opacity="0.55" stroke="#c0caf5" stroke-width="1.2" vector-effect="non-scaling-stroke" />
          <g stroke-opacity="0.5">${_}</g>
          <line x1=${-n/2} y1=${d/2} x2=${n/2} y2=${d/2} stroke="#e0af68" stroke-width="2" vector-effect="non-scaling-stroke" />`}case"piano":u=rt`${c(-n/2+.04,i/2-i*.42,n-.08,i*.36,.5)}`;break;case"plant":case"table_plant":case"cactus":case"snake_plant":case"vase":return rt`<circle r=${Math.min(n,i)/2} fill=${r} fill-opacity=${a+.1} stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          <circle r=${Math.min(n,i)/5} fill="none" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`;case"dragon_tree":case"palm":case"monstera":{let d=Math.min(n,i)/2,f=t.type==="monstera"?7:9,p=Array.from({length:f},(_,g)=>{let m=g/f*Math.PI*2;return h(0,0,Math.cos(m)*d*.95,Math.sin(m)*d*.95)});return rt`<circle r=${d} fill=${r} fill-opacity=${a} stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />${p}
          <circle r=${d*.25} fill=${r} fill-opacity="0.4" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`}case"round_table":case"side_table":return rt`<ellipse rx=${n/2} ry=${i/2} fill=${r} fill-opacity=${a} stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          <ellipse rx=${n/2-.05} ry=${i/2-.05} fill="none" stroke=${r} stroke-opacity="0.6" stroke-width="1" vector-effect="non-scaling-stroke" />`;case"office_chair":return rt`<circle r=${Math.min(n,i)/2} fill="none" stroke=${r} stroke-opacity="0.6" stroke-width="1" vector-effect="non-scaling-stroke" />
          <rect x=${-n*.38} y=${-i*.36} width=${n*.76} height=${i*.72} rx="0.06" fill=${r} fill-opacity=${a+.1} stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          ${c(-n*.36,-i*.42,n*.72,.07)}`;case"dog_bed":return rt`<ellipse rx=${n/2} ry=${i/2} fill=${r} fill-opacity=${a} stroke=${r} stroke-width="1.1" vector-effect="non-scaling-stroke" />
          <ellipse rx=${n*.33} ry=${i*.3} fill=${r} fill-opacity="0.3" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`;case"dartboard":return rt`${l}<circle r=${Math.min(n,.2)} fill="none" stroke="#f7768e" stroke-width="1" vector-effect="non-scaling-stroke" />`;case"washer":u=rt`<circle r=${Math.min(n,i)*.3} fill="none" stroke=${r} stroke-width="1" vector-effect="non-scaling-stroke" />`;break;case"aquarium":u=rt`<rect x=${-n/2+.03} y=${-i/2+.03} width=${n-.06} height=${i-.06} fill="#2ac3de" fill-opacity="0.25" />`;break;case"monitor":u=rt`<rect x=${-n/2} y=${-.02} width=${n} height="0.03" fill=${r} />`;break;case"gas_grill":u=rt`${c(-n*.31,-i/2,n*.62,i,.3)}${h(-n*.2,0,n*.2,0)}`;break;case"nightstand":case"dresser":case"sideboard":case"kitchen_wall":u=h(-n/2,i/2-.04,n/2,i/2-.04);break;case"wall_mirror":case"picture":u=rt`<rect x=${-n/2} y=${-i/2} width=${n} height=${i} fill=${t.type==="wall_mirror"?"#c0caf5":r} fill-opacity="0.6" />`;break;case"printer3d":u=rt`${c(-n/2+.06,-i/2+.06,n-.12,i-.12,.1)}${h(-n/2+.03,0,n/2-.03,0)}`;break;default:break}return rt`${l}${u}`}_renderSelection(t){if(this.mode!=="edit"||!this.selection)return X;let e=this._view.s,n=6/e,i=(u,d,f,p=-1,_="#2ec4b0",g="circle")=>g==="circle"?rt`<circle data-handle=${f} data-index=${p} cx=${u} cy=${d} r=${n} fill="#13141c" stroke=${_} stroke-width="2" vector-effect="non-scaling-stroke" style="cursor:pointer" />`:rt`<rect data-handle=${f} data-index=${p} x=${u-n} y=${d-n} width=${n*2} height=${n*2} fill="#13141c" stroke=${_} stroke-width="2" vector-effect="non-scaling-stroke" style="cursor:nwse-resize" />`;if(this.selection.type==="room"){let u=t.rooms.find(_=>_.id===this.selection.id);if(!u)return X;let d=u.points.length,f=[],p=[];for(let _=0;_<d;_++){let g=u.points[_],m=u.points[(_+1)%d],y=Math.hypot(m[0]-g[0],m[1]-g[1]),v=(g[0]+m[0])/2,x=(g[1]+m[1])/2,R=Math.atan2(m[1]-g[1],m[0]-g[0])*180/Math.PI,E=R>90||R<-90?180:0;y*e>50&&f.push(rt`<text class="dim" font-size=${10.5/e} stroke-width=${3/e} text-anchor="middle"
            transform="translate(${v} ${x}) rotate(${R+E}) translate(0 ${-7/e})">${y.toFixed(2)} m</text>`),p.push(rt`<circle data-handle="mid" data-index=${_} cx=${v} cy=${x} r=${n*.7} fill="#2ec4b0" fill-opacity="0.5" style="cursor:copy" />`)}return rt`${f}${p}${u.points.map((_,g)=>i(_[0],_[1],"vertex",g))}`}let r=t.items.find(u=>u.id===this.selection.id);if(!r)return X;if(r.type==="chain"){let u=Rf(r),d=[],f=[];for(let p=1;p<u.length;p++){let[_,g]=u[p-1],[m,y]=u[p],v=Math.hypot(m-_,y-g);if(d.push(rt`<circle data-handle="cmid" data-index=${p-1} cx=${(_+m)/2} cy=${(g+y)/2} r=${n*.7} fill="#2ec4b0" fill-opacity="0.5" style="cursor:copy" />`),v*e>50){let x=Math.atan2(y-g,m-_)*180/Math.PI,R=x>90||x<-90?180:0;f.push(rt`<text class="dim" font-size=${10.5/e} stroke-width=${3/e} text-anchor="middle"
            transform="translate(${(_+m)/2} ${(g+y)/2}) rotate(${x+R}) translate(0 ${-8/e})">${v.toFixed(2)} m</text>`)}}return rt`${f}${d}${u.map((p,_)=>i(p[0],p[1],"cvertex",_))}`}let o=Df(r),a=r.rot*rs,l=r.x+Math.sin(a)*(r.d/2+22/e),h=r.y-Math.cos(a)*(r.d/2+22/e),c=[r.x+Math.sin(a)*(r.d/2),r.y-Math.cos(a)*(r.d/2)];return rt`
      <polygon points=${o.map(u=>u.join(",")).join(" ")} fill="none" stroke="#2ec4b0" stroke-dasharray="4 3" stroke-width="1.5" vector-effect="non-scaling-stroke" style="pointer-events:none" />
      <line x1=${c[0]} y1=${c[1]} x2=${l} y2=${h} stroke="#2ec4b0" stroke-width="1" vector-effect="non-scaling-stroke" />
      ${i(l,h,"rotate",-1,"#bb9af7")}
      ${i(o[2][0],o[2][1],"resize",-1,"#2ec4b0","rect")}
      <text class="dim" font-size=${10/e} stroke-width=${3/e} x=${o[2][0]+10/e} y=${o[2][1]+14/e}>${r.w.toFixed(2)} × ${r.d.toFixed(2)} m</text>`}_renderDraft(){let t=this._draft;if(!t)return this._renderPlaceGhost();if(t.rect){let[e,n]=t.rect,i=Math.min(e[0],n[0]),r=Math.min(e[1],n[1]),o=Math.abs(n[0]-e[0]),a=Math.abs(n[1]-e[1]),l=this._view.s;return rt`<rect x=${i} y=${r} width=${o} height=${a} fill="#2ec4b0" fill-opacity="0.12" stroke="#2ec4b0" stroke-width="1.5" stroke-dasharray="5 4" vector-effect="non-scaling-stroke" />
        <text class="dim" x=${i+o/2} y=${r-6/l} text-anchor="middle" font-size=${11/l} stroke-width=${3/l}>${o.toFixed(2)} × ${a.toFixed(2)} m</text>`}if(t.points){let e=[...t.points,...t.cursor?[t.cursor]:[]],n=this.tool==="calibrate"?"#e0af68":"#2ec4b0",i=this._view.s,r=e.length>=2?Math.hypot(e[e.length-1][0]-e[e.length-2][0],e[e.length-1][1]-e[e.length-2][1]):0;return rt`<polyline points=${e.map(o=>o.join(",")).join(" ")} fill=${this.tool==="poly"?"#2ec4b0":"none"} fill-opacity="0.08" stroke=${n} stroke-width="1.5" stroke-dasharray="5 4" vector-effect="non-scaling-stroke" />
        ${t.points.map(o=>rt`<circle cx=${o[0]} cy=${o[1]} r=${4/i} fill=${n} />`)}
        ${t.cursor&&r?rt`<text class="dim" x=${t.cursor[0]+8/i} y=${t.cursor[1]-8/i} font-size=${11/i} stroke-width=${3/i}>${r.toFixed(2)} m</text>`:X}`}return X}_renderPlaceGhost(){if(this.tool!=="place"||!this._hover||!this.placeType)return X;let t=Xe(this.placeType);return rt`<rect x=${this._hover[0]-t.w/2} y=${this._hover[1]-t.d/2} width=${t.w} height=${Math.max(t.d,.05)}
      fill=${t.color} fill-opacity="0.25" stroke=${t.color} stroke-dasharray="4 3" vector-effect="non-scaling-stroke" style="pointer-events:none" />`}};_e(lo,"properties",{plan:{attribute:!1},floor:{attribute:!1},hass:{attribute:!1},mode:{type:String},tool:{type:String},placeType:{type:String},selection:{attribute:!1},theme:{type:String},revision:{type:Number},_view:{state:!0},_draft:{state:!0},_hover:{state:!0}}),_e(lo,"styles",Re`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      background: var(--p3d-bg-deep, #0b131d);
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
    }
    :host([theme='day']) {
      background: #e9ecf3;
    }
    svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .room-label {
      font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      fill: #e6edf5;
      paint-order: stroke;
      stroke: #0b131d;
      stroke-linejoin: round;
      pointer-events: none;
    }
    :host([theme='day']) .room-label {
      fill: #1f2335;
      stroke: #ffffff;
    }
    .dim {
      font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      fill: #e0af68;
      paint-order: stroke;
      stroke: #13141c;
      pointer-events: none;
    }
    .item-label {
      font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      fill: #c0caf5;
      pointer-events: none;
      opacity: 0.85;
    }
    :host([theme='day']) .item-label {
      fill: #1f2335;
    }
    .hint {
      position: absolute;
      left: 12px;
      bottom: 12px;
      padding: 7px 11px;
      border-radius: 9px;
      background: color-mix(in srgb, var(--p3d-panel, #131e2c) 88%, transparent);
      border: 1px solid var(--p3d-border, #26364b);
      color: var(--p3d-muted, #8fa0b4);
      font: 500 12px var(--p3d-font, system-ui, sans-serif);
      pointer-events: none;
      backdrop-filter: blur(8px);
    }
    .fitbtn {
      position: absolute;
      right: 12px;
      bottom: 12px;
      height: 32px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid var(--p3d-border, #26364b);
      background: color-mix(in srgb, var(--p3d-panel, #131e2c) 86%, transparent);
      color: var(--p3d-text, #e6edf5);
      font: 600 12.5px var(--p3d-font, system-ui, sans-serif);
      cursor: pointer;
      backdrop-filter: blur(8px);
      box-shadow: var(--p3d-shadow, 0 6px 20px rgba(0, 0, 0, 0.25));
      transition: border-color 0.12s, color 0.12s;
    }
    .fitbtn:hover {
      border-color: var(--p3d-accent, #2ec4b0);
      color: var(--p3d-accent, #2ec4b0);
    }
    .pulse {
      animation: pulse 1.8s ease-in-out infinite;
      transform-box: fill-box;
      transform-origin: center;
    }
    @keyframes pulse {
      0%,
      100% {
        opacity: 0.25;
        transform: scale(0.85);
      }
      50% {
        opacity: 0.7;
        transform: scale(1.15);
      }
    }
  `);var tp={furniture:1,window:2,door:2,light:3,sensor:4};function Kv(s,t){return[...s].sort((e,n)=>{if(e.id===t)return 1;if(n.id===t)return-1;let i=e.type==="rug"?0:tp[e.kind]??1,r=n.type==="rug"?0:tp[n.kind]??1;return i-r||e.z+e.h-(n.z+n.h)})}customElements.get("p3d-plan2d")||customElements.define("p3d-plan2d",lo);var co=class extends Se{constructor(){super(),this.floorId="all",this.theme="neon",this.quality="auto",this.labels=!0,this.walls="full",this.camera="iso",this.controls=!0,this.revision=0,this._error=null}render(){return V`
      <div class="stage"></div>
      ${this._error?V`<div class="err">3D-Ansicht nicht verfügbar: ${this._error}</div>`:""}
      ${this.controls?V`<div class="tools">
            <button title="Wände: voll / niedrig / aus" @click=${this._cycleWalls}>Wände: ${{full:"voll",low:"niedrig",off:"aus"}[this.walls]||"voll"}</button>
            <button title="Schräg von oben" @click=${()=>this.scene?.fit("iso")}>3D</button>
            <button title="Von oben" @click=${()=>this.scene?.fit("top")}>Top</button>
          </div>`:""}
    `}firstUpdated(){try{this.scene=new or(this.renderRoot.querySelector(".stage"),{theme:this.theme,quality:this.quality,labels:this.labels,walls:this.walls,onPick:(t,e)=>this.dispatchEvent(new CustomEvent("pick",{detail:{target:t,mode:e},bubbles:!0,composed:!0}))})}catch(t){this._error=t?.message||String(t),this.requestUpdate();return}this.plan&&(this.scene.setPlan(this.plan,this.floorId),this.scene.fit(this.camera)),this.hass&&this.scene.setHass(this.hass)}updated(t){let e=this.scene;if(e){if((t.has("theme")||t.has("labels")||t.has("walls"))&&(t.get("theme")!==void 0||t.get("labels")!==void 0||t.get("walls")!==void 0)&&e.setOptions({theme:this.theme,labels:this.labels,walls:this.walls}),(t.has("plan")||t.has("floorId")||t.has("revision"))&&this.plan){let n=t.has("plan")&&t.get("plan")?.id!==this.plan.id;e.setPlan(this.plan,this.floorId),(n||t.has("floorId"))&&e.fit(this.camera)}t.has("hass")&&this.hass&&e.setHass(this.hass),t.has("selection")&&e.setSelection(this.selection||null)}}_cycleWalls(){let t=["full","low","off"];this.walls=t[(t.indexOf(this.walls)+1)%t.length]}fit(t){this.scene?.fit(t||this.camera)}focusRoom(t){this.scene?.focusRoom(t)}disconnectedCallback(){super.disconnectedCallback(),this.scene?.dispose(),this.scene=null}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.scene&&this.firstUpdated()}};_e(co,"properties",{plan:{attribute:!1},hass:{attribute:!1},floorId:{type:String},theme:{type:String},quality:{type:String},labels:{type:Boolean},walls:{type:String},selection:{type:String},camera:{type:String},controls:{type:Boolean},revision:{type:Number}}),_e(co,"styles",Re`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      isolation: isolate;
      background: #0d1119;
    }
    .stage {
      position: absolute;
      inset: 0;
    }
    .tools {
      position: absolute;
      right: 12px;
      bottom: 12px;
      display: flex;
      gap: 6px;
      z-index: 2;
    }
    .tools button {
      min-width: 32px;
      height: 32px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid var(--p3d-border, #26364b);
      background: color-mix(in srgb, var(--p3d-panel, #131e2c) 86%, transparent);
      color: var(--p3d-text, #e6edf5);
      font: 600 12.5px var(--p3d-font, system-ui, sans-serif);
      cursor: pointer;
      backdrop-filter: blur(8px);
      box-shadow: var(--p3d-shadow, 0 6px 20px rgba(0, 0, 0, 0.25));
      transition: border-color 0.12s, color 0.12s;
    }
    .tools button:hover {
      border-color: var(--p3d-accent, #2ec4b0);
      color: var(--p3d-accent, #2ec4b0);
    }
    .err {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      color: var(--p3d-muted, #8fa0b4);
      font: 13px var(--p3d-font, system-ui, sans-serif);
      padding: 20px;
      text-align: center;
    }
  `);customElements.get("p3d-view3d")||customElements.define("p3d-view3d",co);var ho=class extends Se{constructor(){super(),this._open=!1,this._q="",this._all=!1,this.placeholder="Entit\xE4t suchen \u2026",this._onDoc=t=>{t.composedPath().includes(this)||(this._open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this._onDoc,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this._onDoc,!0)}_options(){let t=this.hass?.states||{},e=this._q.trim().toLowerCase(),n=this._all?null:this.domains,i=[];for(let r of Object.keys(t)){if(n&&!n.includes(Ee(r)))continue;let o=wi(this.hass,r);e&&!r.toLowerCase().includes(e)&&!o.toLowerCase().includes(e)||i.push({eid:r,name:o})}return i.sort((r,o)=>r.name.localeCompare(o.name)),i}_set(t){this.value=t||null,this._open=!1,this._q="",this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){let t=this._open?this._options():[],e=t.slice(0,80);return V`
      <div class="wrap">
        <input
          type="search"
          .value=${this._open?this._q:this.value?wi(this.hass,this.value):""}
          placeholder=${this.placeholder}
          @focus=${()=>{this._open=!0,this._q=""}}
          @input=${n=>{this._q=n.target.value,this._open=!0}}
          @keydown=${n=>{n.key==="Enter"&&e.length&&this._set(e[0].eid),n.key==="Escape"&&(this._open=!1),n.stopPropagation()}}
        />
        ${this.value?V`<button class="clear" title="Entfernen" @click=${()=>this._set(null)}>✕</button>`:X}
        <button class="toggle" title="Liste" @click=${()=>this._open=!this._open}>▾</button>
      </div>
      ${this.value?V`<div class="cur">${this.value} · ${Pn(this.hass,this.value)}</div>`:X}
      ${this._open?V`<div class="list">
            ${e.map(n=>V`<button class="opt ${n.eid===this.value?"sel":""}" @click=${()=>this._set(n.eid)}>
                <b>${n.name}</b><small>${n.eid}</small>
              </button>`)}
            ${e.length?X:V`<div class="foot">Nichts gefunden.</div>`}
            ${t.length>e.length?V`<div class="foot">… ${t.length-e.length} weitere, Suche verfeinern</div>`:X}
            ${this.domains?V`<div class="foot">
                  <label><input type="checkbox" .checked=${this._all} @change=${n=>this._all=n.target.checked} /> alle Entitäten zeigen</label>
                </div>`:X}
          </div>`:X}
    `}};_e(ho,"properties",{hass:{attribute:!1},value:{type:String},domains:{attribute:!1},placeholder:{type:String},_open:{state:!0},_q:{state:!0},_all:{state:!0}}),_e(ho,"styles",[gr,Re`
      :host {
        display: block;
        position: relative;
      }
      .wrap {
        position: relative;
      }
      input {
        padding-right: 54px !important;
      }
      .clear,
      .toggle {
        position: absolute;
        top: 6px;
        height: 22px;
        width: 22px;
        border: none;
        background: none;
        color: var(--p3d-muted);
        border-radius: 4px;
      }
      .clear {
        right: 26px;
      }
      .toggle {
        right: 4px;
      }
      .clear:hover,
      .toggle:hover {
        color: var(--p3d-text);
        background: var(--p3d-hover);
      }
      .list {
        position: absolute;
        z-index: 20;
        left: 0;
        right: 0;
        top: 38px;
        max-height: 260px;
        overflow: auto;
        background: var(--p3d-panel);
        border: 1px solid var(--p3d-border);
        border-radius: var(--p3d-radius);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        padding: 4px;
      }
      .opt {
        display: flex;
        flex-direction: column;
        gap: 1px;
        width: 100%;
        text-align: left;
        border: none;
        background: none;
        padding: 6px 8px;
        border-radius: 5px;
      }
      .opt:hover,
      .opt.sel {
        background: var(--p3d-accent-soft);
      }
      .opt b {
        font-weight: 400;
        color: var(--p3d-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .opt small {
        color: var(--p3d-muted);
        font-size: 10.5px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .foot {
        padding: 6px 8px;
        color: var(--p3d-muted);
        font-size: 10.5px;
      }
      .cur {
        margin-top: 4px;
        font-size: 10.5px;
        color: var(--p3d-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `]);customElements.get("p3d-entity-picker")||customElements.define("p3d-entity-picker",ho);var ep="plan3d.lastPlan",np="plan3d.view",Jv=80,ip=(s,t=null)=>{try{return localStorage.getItem(s)??t}catch{return t}},sp=(s,t)=>{try{localStorage.setItem(s,t)}catch{}},uo=class extends Se{constructor(){super(),this._plans=[],this._plan=null,this._floorId=null,this._selection=null,this._view=ip(np,"edit"),this._tool="select",this._placeType=null,this._canEdit=!1,this._saveState="saved",this._revision=0,this._history=[],this._future=[],this._dialog=null,this._toast=null,this._leftOpen=!1,this._rightOpen=!1,this._allFloors3d=!0,this._menu=!1,this._loading=!0,this._error=null,this._onKey=t=>this._handleKey(t)}connectedCallback(){super.connectedCallback(),bo(),window.addEventListener("keydown",this._onKey),this._offThumbs=Xf(()=>this._thumbRev=(this._thumbRev||0)+1)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKey),this._offThumbs?.(),this._unsub?.then?.(t=>t?.()),this._unsub=null,this._saveState==="dirty"&&this._save()}shouldUpdate(t){if(t.size===1&&t.has("hass")&&this._initStarted&&this._plan){let e=t.get("hass"),n=this.hass;if(e&&n&&e.areas===n.areas&&e.entities===n.entities&&e.devices===n.devices&&e.user===n.user){for(let i of this.renderRoot.querySelectorAll("p3d-plan2d, p3d-view3d, p3d-entity-picker, p3d-roombar, p3d-roompanel"))i.hass=n;return!1}}return!0}updated(t){let e=this._plan?.settings?.theme==="day"?"light":"dark";this.getAttribute("ui")!==e&&this.setAttribute("ui",e),t.has("hass")&&this.hass&&!this._initStarted&&(this._initStarted=!0,this._init())}async _init(){try{let t=await Me.list(this.hass);this._plans=t.plans,this._canEdit=!!t.can_edit,!this._canEdit&&(this._view==="edit"||this._view==="split")&&(this._view="3d");let e=ip(ep);this._plans.some(n=>n.id===e)||(e=this._plans[0]?.id),e?await this._loadPlan(e):this._canEdit&&await this._createPlan("Wohnung"),this._unsub=Me.subscribe(this.hass,n=>this._onRemoteChange(n))}catch(t){this._error=t?.message||String(t)}this._loading=!1}async _onRemoteChange(t){if(t.action==="deleted"||!this._plans.some(e=>e.id===t.plan_id)){let e=await Me.list(this.hass);this._plans=e.plans}if(t.plan_id===this._plan?.id&&t.action==="saved"&&this._saveState==="saved"&&!this._savingNow){let e=await Me.get(this.hass,t.plan_id);e.updated!==this._plan.updated&&(this._plan=si(e),this._bump())}}async _loadPlan(t){this._saveState==="dirty"&&await this._save();let e=si(await Me.get(this.hass,t));this._plan=e,this._floorId=e.floors[0]?.id,this._selection=null,this._history=[JSON.stringify(e)],this._future=[],this._saveState=this._canEdit?"saved":"readonly",sp(ep,t),this._bump()}async _createPlan(t,e=null){let n=si(e||Qr(t));n.id=je("plan"),n.name=t,await Me.save(this.hass,n),this._plans=(await Me.list(this.hass)).plans,await this._loadPlan(n.id)}get _floor(){return this._plan?.floors.find(t=>t.id===this._floorId)||this._plan?.floors[0]||null}_bump(){this._revision++}_changed(t=!0){if(this._bump(),!t||!this._canEdit)return;let e=JSON.stringify(this._plan);this._history[this._history.length-1]!==e&&(this._history.push(e),this._history.length>Jv&&this._history.shift(),this._future=[]),this._saveState="dirty",clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._save(),900)}async _save(){if(!(!this._plan||!this._canEdit)){clearTimeout(this._saveTimer),this._saveState="saving",this._savingNow=!0;try{let t=await Me.save(this.hass,this._plan);this._plan.updated=t.updated,this._saveState="saved";let e=this._plans.find(n=>n.id===t.id);(!e||e.name!==t.name)&&(this._plans=(await Me.list(this.hass)).plans)}catch(t){this._saveState="error",this._showToast(`Speichern fehlgeschlagen: ${t?.message||t}`)}finally{this._savingNow=!1}}}_undo(){this._history.length<2||(this._future.push(this._history.pop()),this._restore(this._history[this._history.length-1]))}_redo(){let t=this._future.pop();t&&(this._history.push(t),this._restore(t))}_restore(t){let e=this._floorId;this._plan=si(JSON.parse(t)),this._plan.floors.some(n=>n.id===e)||(this._floorId=this._plan.floors[0].id),this._selection&&!this._findSel()&&(this._selection=null),this._bump(),this._saveState="dirty",clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._save(),900)}_findSel(){let t=this._selection,e=this._floor;return!t||!e?null:t.type==="room"?e.rooms.find(n=>n.id===t.id):e.items.find(n=>n.id===t.id)}_handleKey(t){if(!this.isConnected||!this._plan||t.composedPath().some(l=>["INPUT","TEXTAREA","SELECT"].includes(l.tagName)||l.isContentEditable))return;if(this._dialog){t.key==="Escape"&&(this._dialog=null);return}let n=t.ctrlKey||t.metaKey;if(!(this._canEdit&&(this._view==="edit"||this._view==="split")))return;let r=t.key.toLowerCase(),o=this.renderRoot.querySelector("p3d-plan2d");if(n&&r==="z"&&!t.shiftKey)return this._stop(t,()=>this._undo());if(n&&r==="y"||n&&t.shiftKey&&r==="z")return this._stop(t,()=>this._redo());if(n&&r==="d")return this._stop(t,()=>this._duplicate());if(n||t.altKey)return;let a=this._findSel();switch(t.key){case"Delete":case"Backspace":a&&this._stop(t,()=>this._deleteSelection());return;case"Escape":o?.cancelDraft(),this._tool="select",this._placeType=null,this._selection=null;return;case"Enter":o?.finishDraft();return;case"ArrowLeft":case"ArrowRight":case"ArrowUp":case"ArrowDown":{if(!a)return;let l=t.shiftKey?.25:.05,h=t.key==="ArrowLeft"?-l:t.key==="ArrowRight"?l:0,c=t.key==="ArrowUp"?-l:t.key==="ArrowDown"?l:0;this._stop(t,()=>{this._selection.type==="room"?a.points=a.points.map(([u,d])=>[pt(u+h),pt(d+c)]):(a.x=pt(a.x+h),a.y=pt(a.y+c)),this._changed()});return}default:break}if(r==="v")this._setTool("select");else if(r==="r")this._setTool("rect");else if(r==="p")this._setTool("poly");else if(r==="h")this._setTool("pan");else if((r==="q"||r==="e")&&a&&this._selection.type==="item")a.rot=((a.rot+(r==="q"?-15:15))%360+360)%360,this._changed();else if(r==="f"){let l=this.renderRoot.querySelector("p3d-plan2d");l&&(l._userView=!1,l.fit())}}_stop(t,e){t.preventDefault(),e()}_setTool(t,e=null){this._tool=t,this._placeType=e,this.narrow&&(this._leftOpen=!1)}_setView(t){this._view=t,sp(np,t),this._tool="select"}_deleteSelection(){let t=this._floor,e=this._selection;!t||!e||(e.type==="room"?t.rooms=t.rooms.filter(n=>n.id!==e.id):t.items=t.items.filter(n=>n.id!==e.id),this._selection=null,this._changed())}_duplicate(){let t=this._floor,e=this._findSel();if(!(!t||!e)){if(this._selection.type==="room"){let n=Wa(e);n.id=je("room"),n.name=`${e.name} Kopie`,n.points=n.points.map(([i,r])=>[pt(i+.5),pt(r+.5)]),t.rooms.push(n),this._selection={type:"room",id:n.id}}else{let n=Wa(e);n.id=je("item"),n.x=pt(n.x+.3),n.y=pt(n.y+.3),n.entity=null,t.items.push(n),this._selection={type:"item",id:n.id}}this._changed()}}_addFloor(){let t=this._plan.floors.reduce((n,i)=>Math.max(n,i.elevation+i.wall_height+.3),0),e=ii(`Etage ${this._plan.floors.length+1}`,pt(t,2));this._plan.floors.push(e),this._floorId=e.id,this._selection=null,this._changed()}async _deleteFloor(){if(this._plan.floors.length<=1)return this._showToast("Die letzte Etage kann nicht gel\xF6scht werden.");let t=this._floor;await this._ask({title:"Etage l\xF6schen?",text:`\u201E${t.name}\u201C mit allen R\xE4umen und Objekten l\xF6schen?`,confirm:"L\xF6schen",danger:!0})&&(this._plan.floors=this._plan.floors.filter(n=>n.id!==t.id),this._floorId=this._plan.floors[0].id,this._selection=null,this._changed())}async _newPlanDialog(){this._menu=!1;let t=await this._ask({title:"Neuer Grundriss",label:"Name",value:"Wohnung",confirm:"Anlegen"});t&&await this._createPlan(t)}async _renamePlan(){this._menu=!1;let t=await this._ask({title:"Grundriss umbenennen",label:"Name",value:this._plan.name,confirm:"Speichern"});t&&(this._plan.name=t,this._changed(),await this._save())}async _deletePlan(){this._menu=!1,await this._ask({title:"Grundriss l\xF6schen?",text:`\u201E${this._plan.name}\u201C endg\xFCltig l\xF6schen? Das l\xE4sst sich nicht r\xFCckg\xE4ngig machen.`,confirm:"L\xF6schen",danger:!0})&&(await Me.remove(this.hass,this._plan.id),this._plans=(await Me.list(this.hass)).plans,this._plan=null,this._plans.length?await this._loadPlan(this._plans[0].id):await this._createPlan("Wohnung"))}_exportPlan(){this._menu=!1;let t=new Blob([JSON.stringify(this._plan,null,2)],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=`${(this._plan.name||"plan").replace(/[^\w\- ]+/g,"").trim()||"plan"}.3dplan.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)}_importPlan(){this._menu=!1;let t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{let e=t.files?.[0];if(e)try{let n=JSON.parse(await e.text());await this._createPlan(`${n.name||"Import"} (Import)`,n),this._showToast("Grundriss importiert.")}catch(n){this._showToast(`Import fehlgeschlagen: ${n?.message||n}`)}},t.click()}_importNeonPlan(){this._menu=!1;let t=document.createElement("input");t.type="file",t.accept=".json,application/json,*",t.onchange=async()=>{let e=t.files?.[0];if(e)try{this._showToast("Lese NeonPlan-Datei \u2026",2e4);let{buildings:n,images:i}=Jf(JSON.parse(await e.text())),r={},o=new Set(n.flatMap(c=>(c.building.floors||[]).map(u=>u.background?.image_id).filter(Boolean)));for(let c of o){let u=i[c];if(!u)continue;let d=await jv(u),f=(/^data:image\/(\w+)/.exec(u)?.[1]||"png").replace("jpeg","jpg");r[c]={url:await Me.upload(this.hass,`neonplan-${c}.${f}`,u),...d}}let a=null,l=[];for(let c of n){let{plan:u,stats:d}=jf(c.building,{name:`${c.name} (NeonPlan)`,hass:this.hass,backgrounds:r});await Me.save(this.hass,u),a||=u.id,l.push(`${u.name}: ${d.rooms} R\xE4ume, ${d.openings} Fenster/T\xFCren, ${d.items} Objekte`);let f=Qf(d);f&&l.push(`\xFCbersprungen: ${f}`)}this._plans=(await Me.list(this.hass)).plans,a&&await this._loadPlan(a),o.size-Object.keys(r).length>0&&l.push("Grundrissbilder sind nur im Vollbackup enthalten"),this._showToast(`Importiert. ${l.join(" \xB7 ")}`,9e3)}catch(n){this._showToast(`NeonPlan-Import fehlgeschlagen: ${n?.message||n}`,7e3)}},t.click()}_uploadBackground(){let t=document.createElement("input");t.type="file",t.accept="image/png,image/jpeg,image/webp,image/svg+xml",t.onchange=async()=>{let e=t.files?.[0];if(e)try{this._showToast("Lade Grundriss hoch \u2026",1e4);let{dataUrl:n,width:i,height:r,name:o}=await Qv(e),a=await Me.upload(this.hass,o,n),l=this._floor;l.background={url:a,width:i,height:r,scale:i/12,x:0,y:0,opacity:.55,rotation:0,showLive:!1},this._changed(),this.renderRoot.querySelector("p3d-plan2d")?.fit(),this._showToast("Grundriss geladen. Jetzt den Ma\xDFstab kalibrieren: eine bekannte Strecke anklicken.",6e3),this._setTool("calibrate")}catch(n){this._showToast(`Upload fehlgeschlagen: ${n?.message||n}`)}},t.click()}async _onCalibrate(t){let e=t.detail.distance;this._tool="select";let n=this._floor;if(!n?.background||e<.01)return;let i=await this._ask({title:"Ma\xDFstab kalibrieren",label:"Wie lang ist diese Strecke in Wirklichkeit? (Meter)",value:"1.00",confirm:"\xDCbernehmen"}),r=parseFloat(String(i||"").replace(",","."));!r||r<=0||(n.background.scale=n.background.scale*e/r,this._changed(),this.renderRoot.querySelector("p3d-plan2d")?.fit(),this._showToast(`Ma\xDFstab gesetzt: ${n.background.scale.toFixed(1)} px pro Meter`))}_importAreaDevices(t){let e=this._floor;if(!t.area_id)return this._showToast("Dem Raum zuerst einen Bereich zuordnen.");let n=new Set(this._plan.floors.flatMap(h=>h.items.map(c=>c.entity)).filter(Boolean)),i=ja(this.hass,t.area_id,["light","binary_sensor","sensor","media_player"]),r=mn(t.points),o=0,a=0,l=(h,c)=>{let u=o*137.5*Math.PI/180,d=.45+.18*Math.sqrt(o),f=Bn(h,pt(r[0]+Math.cos(u)*d,2),pt(r[1]+Math.sin(u)*d,2),e);f.entity=c,f.name=wi(this.hass,c),e.items.push(f),o++};for(let h of i){if(n.has(h))continue;let c=this.hass.states[h],u=c?.attributes?.device_class,d=Ee(h),f=(c?.attributes?.friendly_name||h).toLowerCase();d==="light"?l(/strip|led|band|boden/.test(f)?"strip":/steh|floor/.test(f)?"floor_lamp":/bloom|go|akzent/.test(f)?"bulb":"ceiling",h):d==="binary_sensor"&&["occupancy","presence","motion"].includes(u)?(l(u==="motion"?"motion":"presence",h),!t.presence&&u!=="motion"&&(t.presence=h)):d==="sensor"&&u==="temperature"?l("climate",h):d==="binary_sensor"&&["window","door","opening","garage_door"].includes(u)&&a++}o&&this._changed(),this._showToast(`${o} Objekt(e) aus dem Bereich \xFCbernommen.${a?` ${a} Fenster-/T\xFCrkontakt(e): Fenster/T\xFCr auf die Wand setzen und dort zuordnen.`:""}`,5e3)}_onSelect(t){this._selection=t.detail||null,this._selection&&this.narrow&&(this._rightOpen=!0)}_onPick(t){let{target:e,mode:n}=t.detail;if(!e)return;if(this._canEdit&&this._view==="split"&&e.type){this._selection={type:e.type,id:e.id};return}let r=()=>{if(e.type==="room")return e.id;for(let o of this._plan.floors){let a=o.items.find(l=>l.id===e.id);if(a)return o.rooms.find(l=>Be([a.x,a.y],l.points))?.id||null}return null};if(e.type==="room"||!e.entity){let o=r();o&&(this._roomPanel=o);return}n==="hold"||!Ka(e.entity)?tn(this,e.entity):Ja(this.hass,e.entity)}_renderRoomPanel(){if(!this._roomPanel||!this._plan)return X;for(let t of this._plan.floors){let e=t.rooms.find(n=>n.id===this._roomPanel);if(e)return V`<p3d-roompanel class="roompanel" .hass=${this.hass} .floor=${t} .room=${e} @close=${()=>this._roomPanel=null}></p3d-roompanel>`}return X}_ask(t){return new Promise(e=>{this._dialog={...t,resolve:e},this.updateComplete.then(()=>this.renderRoot.querySelector(".dialog input")?.select())})}_closeDialog(t){let e=this._dialog;if(!e)return;let n=this.renderRoot.querySelector(".dialog input");this._dialog=null,e.resolve(t?e.label?n?.value?.trim():!0:null)}_showToast(t,e=3200){this._toast=t,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toast=null,e)}render(){if(this._error)return V`<div class="center">3DPlan konnte nicht laden: ${this._error}</div>`;if(this._loading||!this._plan)return V`<div class="center">Lade 3DPlan …</div>`;let t=this._canEdit&&(this._view==="edit"||this._view==="split"),e=this._plan.settings.theme||"neon";return V`
      <div class="app ${this.narrow?"narrow":""}">
        ${this._renderHeader(t)}
        <p3d-roombar
          .plan=${this._plan}
          .floors=${this._view==="3d"&&this._allFloors3d&&this._plan.floors.length>1?this._plan.floors:this._floor?[this._floor]:[]}
          .hass=${this.hass}
          .active=${this._focusRoom}
          .revision=${this._revision}
          @focus-room=${this._onFocusRoom}
        ></p3d-roombar>
        <div class="body">
          ${t?this._renderLeft():X}
          <main class="view-${this._view}">${this._renderMain(e)}</main>
          ${t?this._renderRight():this._renderRoomPanel()}
        </div>
        ${this._dialog?this._renderDialog():X}
        ${this._toast?V`<div class="toast">${this._toast}</div>`:X}
      </div>
    `}_renderHeader(t){let e=[...this._canEdit?[["edit","Editor","edit"],["split","Split","split"]]:[],["3d","3D","cube"],["live","Live","live"]],n=this._plan.settings.theme||"neon",i={saved:["Gespeichert","ok"],dirty:["Ungespeichert","warn"],saving:["Speichert \u2026","warn"],error:["Fehler beim Speichern","err"],readonly:["Nur ansehen","muted"]}[this._saveState];return V`
      <header>
        ${this.narrow?V`<button class="tb" title="Menü" @click=${()=>this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}>
              ${zt("menu",18)}
            </button>`:X}
        <div class="brand"><span class="mark">${zt("cube",18)}</span><b class="lbl">3DPlan</b></div>
        <div class="plan-pick">
          <select class="tname" title="Grundriss wählen" .value=${this._plan.id} @change=${r=>this._loadPlan(r.target.value)}>
            ${this._plans.map(r=>V`<option value=${r.id} ?selected=${r.id===this._plan.id}>${r.name}</option>`)}
          </select>
          ${this._canEdit?V`<div class="menu-wrap">
                <button class="tb ${this._menu?"on":""}" title="Grundriss-Menü" @click=${()=>this._menu=!this._menu}>${zt("dots",18)}</button>
                ${this._menu?V`<div class="menu" @mouseleave=${()=>this._menu=!1}>
                      <button @click=${this._newPlanDialog}>${zt("plus")} Neuer Grundriss</button>
                      <button @click=${this._renamePlan}>${zt("edit")} Umbenennen</button>
                      <button @click=${this._exportPlan}>${zt("download")} Exportieren (JSON)</button>
                      <button @click=${this._importPlan}>${zt("upload")} Importieren (JSON)</button>
                      <button @click=${this._importNeonPlan}>${zt("upload")} NeonPlan 3D importieren</button>
                      <div class="sep"></div>
                      <button class="danger" @click=${this._deletePlan}>${zt("trash")} Löschen</button>
                    </div>`:X}
              </div>`:X}
        </div>
        <span class="hsep"></span>
        <div class="segctl">
          ${e.map(([r,o,a])=>V`<button class="seg ${this._view===r?"on":""}" title=${o} @click=${()=>this._setView(r)}>${zt(a,15)}<span class="lbl">${o}</span></button>`)}
        </div>
        <span class="hsep"></span>
        <div class="segctl floors">
          ${this._view==="3d"&&this._plan.floors.length>1?V`<button class="seg ${this._allFloors3d?"on":""}" title="Alle Etagen" @click=${()=>this._allFloors3d=!this._allFloors3d}>${zt("layers",15)}<span class="lbl">Alle</span></button>`:X}
          ${this._plan.floors.map(r=>V`<button class="seg ${r.id===this._floor?.id&&!(this._view==="3d"&&this._allFloors3d&&this._plan.floors.length>1)?"on":""}"
              @click=${()=>{this._floorId=r.id,this._selection=null,this._allFloors3d=!1,this._focusRoom=null}}>${r.name}</button>`)}
          ${t?V`<button class="seg add" title="Etage hinzufügen" @click=${this._addFloor}>${zt("plus",15)}</button>`:X}
        </div>
        <div class="spacer"></div>
        ${t?V`<button class="tb" title="Rückgängig (Strg+Z)" ?disabled=${this._history.length<2} @click=${this._undo}>${zt("undo",18)}</button>
              <button class="tb" title="Wiederholen (Strg+Y)" ?disabled=${!this._future.length} @click=${this._redo}>${zt("redo",18)}</button>
              <span class="hsep"></span>`:X}
        <button
          class="tb"
          title=${n==="neon"?"Heller Look":"Dunkler Look"}
          @click=${()=>{this._plan.settings.theme=n==="neon"?"day":"neon",this._changed()}}
        >
          ${zt(n==="neon"?"sun":"moon",18)}
        </button>
        <span class="save ${i[1]}" title=${i[0]}>${this._saveState==="saved"?zt("check",13):X}<span class="lbl">${i[0]}</span></span>
      </header>
    `}async _onFocusRoom(t){let e=t.detail.room;if(this._focusRoom=e?.id||null,this._canEdit&&(this._view==="edit"||this._view==="split")||(this._roomPanel=e?.id||null),e){let i=this._plan.floors.find(o=>o.rooms.some(a=>a.id===e.id)),r=this._view==="3d"&&this._allFloors3d;i&&i.id!==this._floor?.id&&!r&&(this._floorId=i.id,this._selection=null)}await this.updateComplete;for(let i of this.renderRoot.querySelectorAll("p3d-plan2d, p3d-view3d"))i.focusRoom?.(e)}_renderMain(t){let e=this._floor,n=this._selection?.type==="item"?this._selection.id:null,i=o=>V`<p3d-plan2d
      .plan=${this._plan}
      .floor=${e}
      .hass=${this.hass}
      .mode=${o}
      .tool=${o==="edit"?this._tool:"select"}
      .placeType=${this._placeType}
      .selection=${this._selection}
      .revision=${this._revision}
      theme=${t}
      @plan-change=${a=>this._changed(a.detail.commit)}
      @select=${this._onSelect}
      @tool=${a=>this._setTool(a.detail.tool)}
      @calibrate=${this._onCalibrate}
      @pick=${this._onPick}
    ></p3d-plan2d>`,r=o=>V`<p3d-view3d
      .plan=${this._plan}
      .hass=${this.hass}
      .floorId=${o}
      .theme=${t}
      .selection=${n}
      .revision=${this._revision}
      @pick=${this._onPick}
    ></p3d-view3d>`;switch(this._view){case"edit":return this._canEdit?i("edit"):r("all");case"split":return this._canEdit?V`${i("edit")}${r(e?.id)}`:r("all");case"live":return i("live");default:return r(this._allFloors3d&&this._plan.floors.length>1?"all":e?.id)}}_renderLibrary(){let t=this._plan?.settings?.theme||"neon",e=(this._libQuery||"").trim().toLowerCase(),n=this._libCat??"living",i=o=>{let a=Wf(o.type,t);return V`<button class="libitem ${this._tool==="place"&&this._placeType===o.type?"on":""}"
        title="${o.label} – ${o.w}×${o.d}×${o.h} m" @click=${()=>this._setTool("place",o.type)}>
        <span class="thumb">${a?V`<img src=${a} alt="" draggable="false" />`:V`<span class="sw" style="background:${o.color}"></span>`}</span>
        <span class="lbl" lang="de">${o.label}</span>
      </button>`},r;if(e){let o=ni.filter(a=>a.label.toLowerCase().includes(e)||a.type.includes(e));Yh(o.map(a=>a.type),t),r=o.length?V`<div class="lib">${o.map(i)}</div>`:V`<div class="muted small">Nichts gefunden.</div>`}else{let o=ni.filter(a=>a.cats.includes(n));Yh(o.map(a=>a.type),t),r=zh.map(a=>{let l=ni.filter(c=>c.cats.includes(a.id)).length,h=a.id===n;return V`<button class="cat ${h?"open":""}" @click=${()=>this._libCat=h?"":a.id}>
            <span class="chev">${zt("right",13)}</span>${a.label}<span class="count">${l}</span>
          </button>
          ${h?V`<div class="lib">${o.map(i)}</div>`:X}`})}return V`<section class="library">
      <h4>Bibliothek</h4>
      <div class="searchbox">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input class="libsearch" type="search" placeholder="Objekte suchen …" .value=${this._libQuery||""} @input=${o=>this._libQuery=o.target.value} />
      </div>
      ${r}
    </section>`}_renderLeft(){let t=[["select","Ausw\xE4hlen","select","V"],["rect","Raum (Rechteck)","rect","R"],["poly","Raum (Polygon)","poly","P"],["pan","Verschieben","pan","H"]],e=this._floor;return V`
      <aside class="left ${this.narrow&&!this._leftOpen?"closed":""}">
        <section>
          <h4>Werkzeuge</h4>
          <div class="tools">
            ${t.map(([n,i,r,o])=>V`<button class="tool ${this._tool===n?"on":""}" title="${i} (${o})" @click=${()=>this._setTool(n)}>
                ${zt(r)}<span>${i}</span><kbd>${o}</kbd>
              </button>`)}
          </div>
        </section>
        ${this._renderLibrary()}
        <section>
          <h4>Struktur <span class="muted">${e.rooms.length} Räume · ${e.items.length} Objekte</span></h4>
          <div class="tree">
            ${e.rooms.map(n=>{let i=e.items.filter(r=>Be([r.x,r.y],n.points));return V`<button class="node ${this._selection?.id===n.id?"on":""}" @click=${()=>this._selection={type:"room",id:n.id}}>
                  <span class="sw" style="background:${n.color}"></span>${n.name}
                </button>
                ${i.map(r=>V`<button class="node sub ${this._selection?.id===r.id?"on":""}" @click=${()=>this._selection={type:"item",id:r.id}}>
                    <span class="dot ${r.entity?"linked":""}"></span>${r.name}
                  </button>`)}`})}
            ${e.items.filter(n=>!e.rooms.some(i=>Be([n.x,n.y],i.points))).map(n=>V`<button class="node ${this._selection?.id===n.id?"on":""}" @click=${()=>this._selection={type:"item",id:n.id}}>
                  <span class="dot ${n.entity?"linked":""}"></span>${n.name}
                </button>`)}
            ${!e.rooms.length&&!e.items.length?V`<div class="muted small">Noch leer. Mit „Raum (Rechteck)“ anfangen oder oben rechts einen Grundriss als Bild laden.</div>`:X}
          </div>
        </section>
      </aside>
      ${this.narrow?V`<button class="drawer-btn left" @click=${()=>this._leftOpen=!this._leftOpen}>${zt(this._leftOpen?"left":"right")}</button>`:X}
    `}_renderRight(){let t=this._findSel(),e;return t&&this._selection.type==="room"?e=this._roomProps(t):t?e=this._itemProps(t):e=this._floorProps(),V`
      <aside class="right ${this.narrow&&!this._rightOpen?"closed":""}">${e}</aside>
      ${this.narrow?V`<button class="drawer-btn right" @click=${()=>this._rightOpen=!this._rightOpen}>${zt(this._rightOpen?"right":"left")}</button>`:X}
    `}_num(t,e,n,{step:i=.05,min:r=-1e3,max:o=1e3,unit:a="m",digits:l=2,after:h}={}){return V`<label class="field"><span>${t}${a?V` <i>${a}</i>`:X}</span>
      <input type="number" step=${i} min=${r} max=${o} .value=${String(pt(e[n]??0,l))}
        @change=${c=>{let u=parseFloat(c.target.value);Number.isFinite(u)&&(e[n]=Math.max(r,Math.min(o,pt(u,3))),h?.(),this._changed())}} /></label>`}_text(t,e,n){return V`<label class="field"><span>${t}</span>
      <input type="text" .value=${e[n]||""} @change=${i=>{e[n]=i.target.value,this._changed()}} /></label>`}_color(t,e,n){return V`<label class="field"><span>${t}</span>
      <div class="swatches">
        ${Jr.map(i=>V`<button class="swatch ${e[n]===i.value?"on":""}" title=${i.name} style="background:${i.value}"
            @click=${()=>{e[n]=i.value,this._changed()}}></button>`)}
        <label class="swatch own" title="Eigene Farbe" style="background:${e[n]}">
          <input type="color" .value=${e[n]||"#7aa2f7"} @change=${i=>{e[n]=i.target.value,this._changed()}} />
        </label>
      </div></label>`}_entity(t,e,n,i){return V`<label class="field"><span>${t}</span>
      <p3d-entity-picker .hass=${this.hass} .value=${e[n]||null} .domains=${i}
        @value-changed=${r=>{e[n]=r.detail.value,n==="entity"&&r.detail.value&&(!e.name||e.name===Xe(e.type)?.label)&&(e.name=wi(this.hass,r.detail.value)),this._changed()}}></p3d-entity-picker></label>`}_select(t,e,n,i){return V`<label class="field"><span>${t}</span>
      <select @change=${r=>{e[n]=r.target.value===""?null:r.target.value,this._changed()}}>
        ${i.map(([r,o])=>V`<option value=${r??""} ?selected=${(e[n]??"")===(r??"")}>${o}</option>`)}
      </select></label>`}_roomProps(t){let e=Of(this.hass),n=Math.abs(ts(t.points));return V`
      <section>
        <h4>${Qe(t).label} <span class="muted">${n.toFixed(2)} m² · ${t.points.length} Ecken</span></h4>
        ${this._text("Name",t,"name")}
        <label class="field"><span>Art</span>
          <select @change=${i=>{let r=Qe(t);t.kind=i.target.value,(/^(Raum|Terrasse|Balkon|Garten)( \d+)?$/.test(t.name)||t.name===r.label)&&(t.name=Qe(t).label.split(" /")[0]),this._changed()}}>
            ${Kr.map(i=>V`<option value=${i.id} ?selected=${Qe(t).id===i.id}>${i.label}</option>`)}
          </select></label>
        ${to(t)?V`<div class="muted small">${Qe(t).railing?"Au\xDFenbereich: keine W\xE4nde, an freien Kanten ein Gel\xE4nder.":"Au\xDFenbereich: keine W\xE4nde. Die Wand zum Haus kommt vom angrenzenden Raum."}</div>`:X}
        ${this._color("Farbe",t,"color")}
        ${this._select("Home-Assistant-Bereich",t,"area_id",[[null,"\u2013 kein Bereich \u2013"],...e.map(i=>[i.area_id,i.name])])}
        <button class="btn wide" ?disabled=${!t.area_id} @click=${()=>this._importAreaDevices(t)}>${zt("bulb",15)} Geräte aus Bereich übernehmen</button>
        ${this._entity("Anwesenheit (Raum leuchtet, Figur erscheint)",t,"presence",jr.room)}
        ${this._entity("Rollo (wird an allen Fenstern des Raums gezeigt)",t,"cover",jr.cover)}
      </section>
      <section>
        <h4>Eckpunkte</h4>
        <div class="muted small">Punkte im Plan ziehen · Mittelpunkte klicken = neuer Punkt · Strg+Ziehen verschiebt Raum mit Inhalt</div>
        <div class="pts">
          ${t.points.map((i,r)=>V`<div class="pt">
              <span class="muted">${r+1}</span>
              <input type="number" step="0.05" .value=${String(i[0])} @change=${o=>{i[0]=pt(parseFloat(o.target.value)||0),this._changed()}} />
              <input type="number" step="0.05" .value=${String(i[1])} @change=${o=>{i[1]=pt(parseFloat(o.target.value)||0),this._changed()}} />
              <button class="btn ghost icon-btn" title="Punkt entfernen" ?disabled=${t.points.length<=3} @click=${()=>{t.points.splice(r,1),this._changed()}}>${zt("close",13)}</button>
            </div>`)}
        </div>
      </section>
      <section class="actions">
        <button class="btn" @click=${this._duplicate}>${zt("copy",15)} Duplizieren</button>
        <button class="btn danger" @click=${this._deleteSelection}>${zt("trash",15)} Löschen</button>
      </section>
    `}_itemProps(t){let e=Xe(t.type),n=ni.filter(r=>r.kind===t.kind),i=this._floor;return V`
      <section>
        <h4>${e.label}</h4>
        ${this._text("Name",t,"name")}
        <label class="field"><span>Typ</span>
          <select @change=${r=>{let o=Xe(r.target.value);t.name===e.label&&(t.name=o.label),Object.assign(t,{type:o.type,w:o.w,d:o.d,h:o.h,color:o.color}),o.type==="chain"&&!t.pts&&(t.pts=[[-1,-.5],[1,-.5],[1,.5]]),o.tilt!==void 0?t.tilt??=o.tilt:delete t.tilt,o.z===null?t.z=pt(Math.max(0,i.wall_height-o.h-.01)):o.z!==void 0&&(t.z=o.z),this._changed()}}>
            ${t.kind==="furniture"?zh.filter(r=>n.some(o=>o.cats[0]===r.id)).map(r=>V`<optgroup label=${r.label}>
                    ${n.filter(o=>o.cats[0]===r.id).map(o=>V`<option value=${o.type} ?selected=${o.type===t.type}>${o.label}</option>`)}
                  </optgroup>`):n.map(r=>V`<option value=${r.type} ?selected=${r.type===t.type}>${r.label}</option>`)}
          </select>
        </label>
        ${this._entity(t.kind==="light"?"Licht-Entit\xE4t":t.kind==="window"||t.kind==="door"?"Kontakt (offen = an)":"Entit\xE4t",t,"entity",jr[t.kind])}
      </section>
      <section>
        <h4>Maße</h4>
        ${t.type==="chain"?V`<div class="muted small">Länge ${Cf(t).toFixed(2)} m · ${t.pts.length} Punkte. Punkte im Plan ziehen, Mittelpunkte klicken = neuer Knick.</div>
              <div class="pts">
                ${t.pts.map((r,o)=>V`<div class="pt chainpt">
                    <span class="muted">${o+1}</span>
                    <span class="muted small">${r[0].toFixed(2)} / ${r[1].toFixed(2)}</span>
                    <button class="btn ghost icon-btn" title="Punkt entfernen" ?disabled=${t.pts.length<=2} @click=${()=>{t.pts.splice(o,1),Xa(t),this._changed()}}>${zt("close",14)}</button>
                  </div>`)}
              </div>`:V`<div class="grid3">
              ${this._num("Breite",t,"w",{min:.02,max:50})}
              ${this._num("Tiefe",t,"d",{min:.01,max:50})}
              ${this._num("H\xF6he",t,"h",{min:.005,max:10})}
            </div>`}
        ${t.tilt!==void 0?this._num("Neigung",t,"tilt",{step:5,min:0,max:90,unit:"\xB0",digits:0}):X}
        <div class="grid3">
          ${this._num("H\xF6he im Raum",t,"z",{min:-1,max:20})}
          ${this._num("X",t,"x",{})}
          ${this._num("Y",t,"y",{})}
        </div>
        ${this._num("Drehung",t,"rot",{step:15,min:-360,max:360,unit:"\xB0",digits:1,after:()=>t.rot=(t.rot%360+360)%360})}
        <div class="muted small">${t.kind==="window"?"H\xF6he im Raum = Br\xFCstungsh\xF6he. ":""}${t.kind==="light"&&t.type!=="floor_lamp"?"H\xF6he im Raum = Unterkante \xFCber dem Boden. ":""}Q/E drehen · Pfeiltasten verschieben</div>
      </section>
      <section>
        <h4>Aussehen</h4>
        ${this._color("Farbe",t,"color")}
        ${t.kind==="light"?this._color("Leuchtfarbe, wenn die Entit\xE4t keine Farbe meldet",t,"glow"):X}
        ${t.kind==="window"?this._entity("Eigenes Rollo (sonst das des Raums)",t,"cover",jr.cover):X}
        ${t.kind==="door"&&!["front_door","patio_door"].includes(t.type)?V`<div class="muted small">Innentüren und Durchgänge sind in 3D nur eine Öffnung in der Wand. Sichtbar sind Haus- und Terrassentüren.</div>`:X}
        ${t.kind==="window"?V`${this._select("\xD6ffnet",t,"open_style",[["tilt","Kippen"],["swing","Drehen"]])}
              ${t.open_style==="swing"?this._select("Anschlag",t,"hinge",[["left","Links"],["right","Rechts"]]):X}
              <label class="check"><input type="checkbox" .checked=${!!t.invert} @change=${r=>{t.invert=r.target.checked,this._changed()}} /> Öffnet zur anderen Seite</label>`:X}
        ${t.kind==="door"?V`${this._select("Anschlag",t,"hinge",[["left","Links"],["right","Rechts"]])}
              <label class="check"><input type="checkbox" .checked=${!!t.invert} @change=${r=>{t.invert=r.target.checked,this._changed()}} /> Öffnet zur anderen Seite</label>`:X}
        ${t.kind==="sensor"?this._select("Anzeige",t,"show",[["person","Figur bei Anwesenheit"],["value","Messwert"],["dot","Leuchtpunkt"]]):X}
      </section>
      <section class="actions">
        <button class="btn" @click=${this._duplicate}>${zt("copy",15)} Duplizieren</button>
        <button class="btn danger" @click=${this._deleteSelection}>${zt("trash",15)} Löschen</button>
      </section>
    `}_floorProps(){let t=this._floor,e=t.background,n=this._plan.settings;return V`
      <section>
        <h4>Etage</h4>
        ${this._text("Name",t,"name")}
        <div class="grid3">
          ${this._num("H\xF6he (Boden)",t,"elevation",{min:-20,max:200})}
          ${this._num("Wandh\xF6he",t,"wall_height",{min:.5,max:10})}
          ${this._num("Wandst\xE4rke",t,"wall_thickness",{min:.02,max:1,step:.01})}
        </div>
        <button class="btn danger wide" ?disabled=${this._plan.floors.length<=1} @click=${this._deleteFloor}>${zt("trash",15)} Etage löschen</button>
      </section>
      <section>
        <h4>Grundriss-Bild</h4>
        ${e?V`
              <label class="field"><span>Deckkraft</span>
                <input type="range" min="0.05" max="1" step="0.05" .value=${String(e.opacity??.5)} @input=${i=>{e.opacity=parseFloat(i.target.value),this._changed(!1)}} @change=${()=>this._changed()} /></label>
              <div class="grid3">
                ${this._num("Versatz X",e,"x",{})}
                ${this._num("Versatz Y",e,"y",{})}
                ${this._num("Drehung",e,"rotation",{step:.5,unit:"\xB0",digits:1})}
              </div>
              <div class="muted small">Maßstab: ${e.scale.toFixed(1)} px/m · Bild ${(e.width/e.scale).toFixed(2)} × ${(e.height/e.scale).toFixed(2)} m</div>
              <button class="btn wide ${this._tool==="calibrate"?"on":""}" @click=${()=>this._setTool("calibrate")}>${zt("ruler",15)} Maßstab kalibrieren</button>
              <label class="check"><input type="checkbox" .checked=${!!e.showLive} @change=${i=>{e.showLive=i.target.checked,this._changed()}} /> Auch in der Live-Ansicht zeigen</label>
              <label class="check"><input type="checkbox" .checked=${!!e.hidden} @change=${i=>{e.hidden=i.target.checked,this._changed()}} /> Ausblenden</label>
              <div class="row">
                <button class="btn" @click=${this._uploadBackground}>${zt("image",15)} Ersetzen</button>
                <button class="btn danger" @click=${()=>{t.background=null,this._changed()}}>${zt("trash",15)} Entfernen</button>
              </div>`:V`<div class="muted small">Grundriss als Bild (PNG, JPG, WebP, SVG) hinterlegen, dann den Maßstab über eine bekannte Strecke kalibrieren und die Räume nachzeichnen.</div>
              <button class="btn wide" @click=${this._uploadBackground}>${zt("image",15)} Grundriss laden</button>`}
      </section>
      <section>
        <h4>Plan</h4>
        <label class="field"><span>Raster</span>
          <select @change=${i=>{n.grid=parseFloat(i.target.value),this._changed()}}>
            ${[.01,.05,.1,.25,.5].map(i=>V`<option value=${i} ?selected=${n.grid===i}>${i*100} cm</option>`)}
          </select></label>
        <label class="check"><input type="checkbox" .checked=${!!n.colored_floors} @change=${i=>{n.colored_floors=i.target.checked,this._changed()}} /> Bunte Böden (jeder Raum in seiner Farbe)</label>
        <label class="field"><span>Konturen an Möbeln</span>
          <select @change=${i=>{n.outlines=i.target.value,this._changed()}}>
            ${[["off","Aus"],["subtle","Dezent"],["strong","Kr\xE4ftig"]].map(([i,r])=>V`<option value=${i} ?selected=${(n.outlines||"subtle")===i}>${r}</option>`)}
          </select></label>
        <div class="muted small">
          Tastenkürzel: V Auswählen · R Rechteck · P Polygon · H Verschieben · F Einpassen · Entf Löschen · Strg+D Duplizieren · Strg+Z/Y Rückgängig/Wiederholen · Alt beim Ziehen = ohne Raster
        </div>
      </section>
    `}_renderDialog(){let t=this._dialog;return V`<div class="backdrop" @click=${e=>e.target===e.currentTarget&&this._closeDialog(!1)}>
      <div class="dialog">
        <h3>${t.title}</h3>
        ${t.text?V`<p>${t.text}</p>`:X}
        ${t.label?V`<label class="field"><span>${t.label}</span>
              <input type="text" .value=${t.value||""} @keydown=${e=>{e.key==="Enter"&&this._closeDialog(!0),e.key==="Escape"&&this._closeDialog(!1)}} /></label>`:X}
        <div class="row end">
          <button class="btn ghost" @click=${()=>this._closeDialog(!1)}>Abbrechen</button>
          <button class="btn ${t.danger?"danger":"primary"}" @click=${()=>this._closeDialog(!0)}>${t.confirm||"OK"}</button>
        </div>
      </div>
    </div>`}};_e(uo,"properties",{hass:{attribute:!1},narrow:{type:Boolean},panel:{attribute:!1},_plans:{state:!0},_plan:{state:!0},_floorId:{state:!0},_selection:{state:!0},_view:{state:!0},_tool:{state:!0},_placeType:{state:!0},_canEdit:{state:!0},_saveState:{state:!0},_revision:{state:!0},_dialog:{state:!0},_toast:{state:!0},_leftOpen:{state:!0},_rightOpen:{state:!0},_allFloors3d:{state:!0},_menu:{state:!0},_loading:{state:!0},_error:{state:!0},_libCat:{state:!0},_libQuery:{state:!0},_thumbRev:{state:!0},_focusRoom:{state:!0},_roomPanel:{state:!0}}),_e(uo,"styles",[_r,Re`
      :host {
        display: block;
        background: var(--p3d-bg);
      }
      .center {
        height: 100vh;
        display: grid;
        place-items: center;
        color: var(--p3d-muted);
      }
      /* HA gibt dem Panel keine feste Höhe -> an der Fensterhöhe festmachen,
         sonst wächst alles mit der Objektliste und der Plan landet unten */
      .app {
        height: 100vh;
        height: 100dvh;
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      header {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px;
        height: 52px;
        flex: none;
        background: var(--p3d-head);
        color: var(--p3d-head-ink);
        border-bottom: 1px solid var(--p3d-head-line);
        overflow-x: auto;
        scrollbar-width: none;
      }
      header::-webkit-scrollbar {
        display: none;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-right: 4px;
        flex: none;
      }
      .brand b {
        color: var(--p3d-head-on);
        font-size: 15px;
        letter-spacing: -0.01em;
      }
      .mark {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        display: grid;
        place-items: center;
        color: #fff;
        background: linear-gradient(135deg, #2ec4b0, #2f6fe0);
        box-shadow: 0 4px 14px rgba(46, 196, 176, 0.25);
      }
      .plan-pick {
        display: flex;
        gap: 2px;
        align-items: center;
        flex: none;
      }
      select.tname {
        width: auto;
        min-width: 120px;
        max-width: 220px;
        height: 34px;
        background: transparent;
        border: 1px solid transparent;
        color: var(--p3d-head-on);
        font-weight: 650;
        font-size: 14.5px;
        letter-spacing: -0.01em;
        padding: 0 8px;
        cursor: pointer;
      }
      select.tname:hover {
        border-color: var(--p3d-head-line);
      }
      select.tname:focus {
        border-color: var(--p3d-accent);
        box-shadow: none;
      }
      select option {
        background: var(--p3d-panel);
        color: var(--p3d-text);
      }
      .tb {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 34px;
        height: 34px;
        padding: 0 8px;
        border-radius: 9px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--p3d-head-ink);
        flex: none;
        transition: background 0.12s, color 0.12s;
      }
      .tb:hover {
        background: var(--p3d-head-line);
        color: var(--p3d-head-on);
      }
      .tb.on {
        background: var(--p3d-accent);
        color: var(--p3d-accent-ink);
      }
      .tb[disabled] {
        opacity: 0.35;
        pointer-events: none;
      }
      .hsep {
        width: 1px;
        height: 22px;
        background: var(--p3d-head-line);
        margin: 0 4px;
        flex: none;
      }
      .segctl {
        display: inline-flex;
        background: var(--p3d-head-line);
        border-radius: 10px;
        padding: 3px;
        gap: 2px;
        flex: none;
      }
      .seg {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 28px;
        padding: 0 11px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--p3d-head-ink);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        transition: background 0.12s, color 0.12s;
      }
      .seg:hover {
        color: var(--p3d-head-on);
        background: rgba(255, 255, 255, 0.05);
      }
      .seg.on {
        background: var(--p3d-accent);
        color: var(--p3d-accent-ink);
        box-shadow: 0 2px 8px rgba(46, 196, 176, 0.25);
      }
      .seg.add {
        padding: 0 8px;
      }
      .menu-wrap {
        position: relative;
      }
      .menu {
        position: fixed;
        top: 50px;
        z-index: 30;
        min-width: 230px;
        background: var(--p3d-panel);
        color: var(--p3d-text);
        border: 1px solid var(--p3d-border);
        border-radius: 12px;
        padding: 5px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        border: none;
        background: none;
        padding: 8px 10px;
        border-radius: 8px;
        text-align: left;
        font-weight: 550;
      }
      .menu button:hover {
        background: var(--p3d-panel-2);
      }
      .menu button.danger {
        color: var(--p3d-danger);
      }
      .menu button.danger:hover {
        background: var(--p3d-danger-bg);
      }
      .menu .sep {
        margin: 4px 0;
      }
      .spacer {
        flex: 1;
        min-width: 8px;
      }
      .save {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        font-weight: 650;
        padding: 3px 11px;
        border-radius: 99px;
        margin-left: 4px;
        flex: none;
        white-space: nowrap;
      }
      .save.ok {
        color: var(--p3d-ok);
        background: var(--p3d-ok-bg);
      }
      .save.warn {
        color: var(--p3d-warn);
        background: var(--p3d-warn-bg);
      }
      .save.err {
        color: var(--p3d-danger);
        background: var(--p3d-danger-bg);
      }
      .save.muted {
        color: var(--p3d-muted);
        background: var(--p3d-head-line);
      }
      p3d-roompanel.roompanel {
        width: 330px;
        flex: none;
        border-left: 1px solid var(--p3d-border);
      }
      .narrow p3d-roompanel.roompanel {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        z-index: 12;
        width: min(330px, 92vw);
        box-shadow: 0 0 30px rgba(0, 0, 0, 0.45);
      }
      p3d-roombar {
        flex: none;
        background: var(--p3d-panel);
        border-bottom: 1px solid var(--p3d-border);
      }
      .body {
        flex: 1;
        display: flex;
        min-height: 0;
        position: relative;
      }
      aside {
        width: 280px;
        flex: none;
        overflow: auto;
        background: var(--p3d-panel);
        border-right: 1px solid var(--p3d-border);
        padding: 2px 0 24px;
      }
      aside.right {
        width: 300px;
        border-right: none;
        border-left: 1px solid var(--p3d-border);
      }
      section {
        padding: 14px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        border-bottom: 1px solid var(--p3d-border);
      }
      section:last-child {
        border-bottom: none;
      }
      h4 {
        margin: 0;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        color: var(--p3d-muted);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
      }
      h4 .muted {
        text-transform: none;
        letter-spacing: 0;
        font-size: 11.5px;
        font-weight: 500;
        opacity: 0.8;
      }
      .small {
        font-size: 12px;
        line-height: 1.5;
      }
      label.field i {
        font-style: normal;
        color: var(--p3d-dim);
      }
      .check {
        display: flex;
        gap: 9px;
        align-items: center;
        color: var(--p3d-text);
        font-size: 13px;
      }
      .tools {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .tool {
        display: flex;
        align-items: center;
        gap: 10px;
        border: 0;
        background: none;
        border-radius: var(--p3d-radius);
        padding: 8px 10px;
        text-align: left;
        font-weight: 550;
        transition: background 0.12s, color 0.12s;
      }
      .tool span {
        flex: 1;
      }
      .tool kbd {
        font: 600 10.5px var(--p3d-mono);
        color: var(--p3d-muted);
        background: var(--p3d-panel-2);
        border: 1px solid var(--p3d-border);
        border-radius: 5px;
        padding: 1px 6px;
      }
      .tool:hover {
        background: var(--p3d-panel-2);
      }
      .tool.on {
        background: var(--p3d-accent-soft);
        color: var(--p3d-accent);
        box-shadow: inset 3px 0 0 var(--p3d-accent);
      }
      .tool.on kbd {
        color: var(--p3d-accent);
        border-color: transparent;
        background: transparent;
      }
      .searchbox {
        position: relative;
      }
      .searchbox svg {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--p3d-muted);
        pointer-events: none;
      }
      .libsearch {
        padding-left: 34px !important;
      }
      .cat {
        display: flex;
        align-items: center;
        gap: 7px;
        width: 100%;
        border: none;
        background: none;
        color: var(--p3d-muted);
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        padding: 8px 4px 6px;
        border-radius: 6px;
        text-align: left;
        cursor: pointer;
      }
      .cat:hover {
        color: var(--p3d-text);
      }
      .cat.open {
        color: var(--p3d-text);
      }
      .cat .chev {
        display: inline-flex;
        transition: transform 0.15s;
      }
      .cat.open .chev {
        transform: rotate(90deg);
      }
      .cat .count {
        margin-left: auto;
        font-size: 11px;
        letter-spacing: 0;
        opacity: 0.65;
      }
      .lib {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        margin: 2px 0 8px;
      }
      .libitem {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        border: 1px solid var(--p3d-border);
        background: var(--p3d-panel);
        border-radius: 10px;
        padding: 5px 4px 6px;
        font-size: 11px;
        font-weight: 550;
        line-height: 1.2;
        text-align: center;
        overflow: hidden;
        cursor: pointer;
        transition: border-color 0.12s, background 0.12s, transform 0.12s;
      }
      .libitem .thumb {
        width: 100%;
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        border-radius: 7px;
        background: radial-gradient(circle at 50% 62%, color-mix(in srgb, var(--p3d-accent) 12%, transparent), transparent 70%);
      }
      .libitem .thumb img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        pointer-events: none;
      }
      .libitem .thumb .sw {
        width: 40%;
        height: 40%;
        border-radius: 6px;
        opacity: 0.6;
      }
      .libitem .lbl {
        width: 100%;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        min-height: 2.4em;
        overflow-wrap: anywhere;
        hyphens: auto;
      }
      .libitem:hover {
        border-color: var(--p3d-accent);
        background: var(--p3d-accent-soft);
        transform: translateY(-1px);
      }
      .libitem.on {
        background: var(--p3d-accent-soft);
        border-color: var(--p3d-accent);
        color: var(--p3d-accent);
        box-shadow: 0 0 0 1px var(--p3d-accent);
      }
      .sw {
        width: 9px;
        height: 9px;
        border-radius: 3px;
        flex: none;
      }
      .tree {
        display: flex;
        flex-direction: column;
        gap: 1px;
      }
      .node {
        display: flex;
        align-items: center;
        gap: 7px;
        border: none;
        background: none;
        text-align: left;
        padding: 6px 8px;
        border-radius: 7px;
        font-size: 12.5px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .node.sub {
        padding-left: 22px;
        color: var(--p3d-muted);
      }
      .node:hover {
        background: var(--p3d-hover);
      }
      .node.on {
        background: var(--p3d-accent-soft);
        color: var(--p3d-accent);
      }
      .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--p3d-dim);
        flex: none;
      }
      .dot.linked {
        background: var(--p3d-ok);
        box-shadow: 0 0 6px var(--p3d-ok);
      }
      main {
        flex: 1;
        min-width: 0;
        display: flex;
        position: relative;
      }
      main > * {
        flex: 1;
        min-width: 0;
        min-height: 0;
      }
      main.view-split > p3d-view3d {
        border-left: 1px solid var(--p3d-border);
      }
      .swatches {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .swatch {
        width: 20px;
        height: 20px;
        border-radius: 5px;
        border: 2px solid transparent;
        padding: 0;
        position: relative;
        overflow: hidden;
      }
      .swatch.on {
        border-color: var(--p3d-text);
      }
      .swatch.own {
        border: 1px dashed var(--p3d-muted);
        cursor: pointer;
      }
      .swatch.own input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }
      .btn.wide {
        width: 100%;
        justify-content: center;
      }
      .actions {
        flex-direction: row;
      }
      .actions .btn {
        flex: 1;
        justify-content: center;
      }
      .pts {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .pt.chainpt {
        grid-template-columns: 18px 1fr 34px;
      }
      .pt {
        display: grid;
        grid-template-columns: 18px 1fr 1fr 28px;
        gap: 5px;
        align-items: center;
      }
      .row.end {
        justify-content: flex-end;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(8, 16, 26, 0.55);
        display: grid;
        place-items: center;
        z-index: 100;
        backdrop-filter: blur(3px);
      }
      .dialog {
        width: min(420px, calc(100vw - 32px));
        background: var(--p3d-panel);
        border: 1px solid var(--p3d-border);
        border-radius: 14px;
        padding: 22px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      }
      .dialog h3 {
        margin: 0;
        font-size: 16px;
        letter-spacing: -0.01em;
      }
      .dialog p {
        margin: 0;
        color: var(--p3d-muted);
        line-height: 1.5;
      }
      .toast {
        position: fixed;
        left: 50%;
        bottom: 22px;
        transform: translateX(-50%);
        background: var(--p3d-panel-2);
        border: 1px solid var(--p3d-border);
        border-left: 3px solid var(--p3d-accent);
        padding: 9px 14px;
        border-radius: 7px;
        z-index: 90;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        max-width: calc(100vw - 40px);
      }
      /* schmale Bildschirme: Seitenleisten als Schubladen */
      .narrow aside {
        position: absolute;
        top: 0;
        bottom: 0;
        z-index: 10;
        box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
      }
      .narrow aside.left {
        left: 0;
      }
      .narrow aside.right {
        right: 0;
      }
      .narrow aside.closed {
        display: none;
      }
      .narrow .lbl {
        display: none;
      }
      .drawer-btn {
        position: absolute;
        top: 50%;
        z-index: 11;
        width: 22px;
        height: 54px;
        border: 1px solid var(--p3d-border);
        background: var(--p3d-panel-2);
        color: var(--p3d-text);
        display: grid;
        place-items: center;
        padding: 0;
      }
      .drawer-btn.left {
        left: 0;
        border-radius: 0 6px 6px 0;
      }
      .drawer-btn.right {
        right: 0;
        border-radius: 6px 0 0 6px;
      }
      @media (max-width: 1100px) {
        .lbl {
          display: none;
        }
      }
    `]);function jv(s){return new Promise(t=>{let e=new Image;e.onload=()=>t({width:e.naturalWidth||1e3,height:e.naturalHeight||800}),e.onerror=()=>t({width:1e3,height:800}),e.src=s})}async function Qv(s){let t=s.type==="image/svg+xml"||s.name.toLowerCase().endsWith(".svg"),e=await new Promise((c,u)=>{let d=new FileReader;d.onload=()=>c(d.result),d.onerror=u,d.readAsDataURL(s)}),n=await new Promise((c,u)=>{let d=new Image;d.onload=()=>c(d),d.onerror=()=>u(new Error("Bild konnte nicht gelesen werden")),d.src=e}),i=n.naturalWidth||1e3,r=n.naturalHeight||800;if(t)return{dataUrl:e,width:i,height:r,name:s.name};let o=3600;if(Math.max(i,r)<=o&&s.size<4*1024*1024)return{dataUrl:e,width:i,height:r,name:s.name};let a=o/Math.max(i,r);i=Math.round(i*Math.min(1,a)),r=Math.round(r*Math.min(1,a));let l=document.createElement("canvas");l.width=i,l.height=r;let h=l.getContext("2d");return h.fillStyle="#ffffff",h.fillRect(0,0,i,r),h.drawImage(n,0,0,i,r),{dataUrl:l.toDataURL("image/jpeg",.88),width:i,height:r,name:s.name.replace(/\.\w+$/,".jpg")}}customElements.get("plan3d-panel")||customElements.define("plan3d-panel",uo);var rp={plan:"",floor:"all",view:"3d",theme:"",quality:"auto",height:420,fill:!1,labels:!0,walls:"full",camera:"iso",tap_action:"toggle",switcher:!0,rooms:!1,room_panel:!0},fo=class extends Se{static getConfigElement(){return document.createElement("plan3d-card-editor")}static getStubConfig(){return{plan:"",view:"3d"}}setConfig(t){if(!t)throw new Error("Ung\xFCltige Konfiguration");let e=this._config?.plan;this._config={...rp,...t},this._view=this._config.view,this._floor=this._config.floor,e!==void 0&&e!==this._config.plan&&(this._plan=null,this._loaded=!1)}getCardSize(){return Math.ceil((this._config?.height||420)/50)}getGridOptions(){return{columns:12,rows:Math.ceil((this._config?.height||420)/56),min_rows:3,min_columns:4}}connectedCallback(){super.connectedCallback(),bo(),this.hass&&!this._sub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._sub?.then?.(t=>t?.()),this._sub=null}updated(t){let e=(this._config?.theme||this._plan?.settings?.theme)==="day"?"light":"dark";this.getAttribute("ui")!==e&&this.setAttribute("ui",e),t.has("hass")&&this.hass&&(this._loaded||this._load(),this._sub||this._subscribe()),t.has("_config")&&this.hass&&!this._loaded&&this._load()}_subscribe(){try{this._sub=Me.subscribe(this.hass,t=>{(t.plan_id===this._plan?.id||!this._plan)&&(this._loaded=!1,this._load())})}catch{this._sub=null}}async _load(){if(!this._loading){this._loaded=!0,this._loading=!0;try{let t=this._config.plan;if(!t&&(t=(await Me.list(this.hass)).plans[0]?.id,!t))throw new Error("Noch kein Grundriss vorhanden. Lege im 3DPlan-Panel einen an.");this._plan=si(await Me.get(this.hass,t)),this._err=null}catch(t){let e=t?.code==="unknown_command"?"Die 3DPlan-Integration ist nicht eingerichtet.":t?.message||String(t);this._err=e}finally{this._loading=!1}}}_onPick(t){let{target:e,mode:n}=t.detail;if(!e)return;if(this._config.room_panel!==!1&&(e.type==="room"||!e.entity)){let r=e.type==="room"?e.id:null;if(!r)for(let o of this._plan.floors){let a=o.items.find(l=>l.id===e.id);a&&(r=o.rooms.find(l=>Be([a.x,a.y],l.points))?.id||null)}r&&(this._roomPanel=r);return}if(!e?.entity)return;let i=this._config.tap_action;if(n==="hold"||i==="more-info"||!Ka(e.entity)){(i!=="none"||n==="hold")&&tn(this,e.entity);return}i==="toggle"&&Ja(this.hass,e.entity)}async _onFocusRoom(t){let e=t.detail.room;if(this._room=e?.id||null,this._config.room_panel!==!1&&(this._roomPanel=e?.id||null),e&&this._floor!=="all"){let n=this._plan.floors.find(i=>i.rooms.some(r=>r.id===e.id));n&&n.id!==this._floor&&(this._floor=n.id)}await this.updateComplete,this.renderRoot.querySelector("p3d-plan2d, p3d-view3d")?.focusRoom?.(e)}render(){let t=this._config;if(!t)return X;let e=t.fill?"height:100%":`height:${Number(t.height)||420}px`;if(this._err)return V`<ha-card><div class="msg">${this._err}</div></ha-card>`;if(!this._plan)return V`<ha-card style=${e}><div class="msg">Lade Grundriss …</div></ha-card>`;let n=this._plan,i=t.theme||n.settings.theme||"neon",r=n.floors,o=this._floor==="all"&&this._view==="2d"?r[0].id:this._floor||"all",a=r.find(l=>l.id===o)||r[0];return V`
      <ha-card style=${e} class=${i}>
        <div class="stage">
          ${this._view==="2d"?V`<p3d-plan2d .plan=${n} .floor=${a} .hass=${this.hass} mode="live" theme=${i} @pick=${this._onPick}></p3d-plan2d>`:V`<p3d-view3d
                .plan=${n}
                .hass=${this.hass}
                .floorId=${o}
                .theme=${i}
                .quality=${t.quality}
                .labels=${t.labels!==!1}
                .walls=${t.walls}
                .camera=${t.camera}
                .controls=${t.switcher!==!1}
                @pick=${this._onPick}
              ></p3d-view3d>`}
        </div>
        ${t.switcher!==!1||t.rooms?V`<div class="top">
              ${t.switcher!==!1?V`<div class="bar">
                    <button class=${this._view==="3d"?"on":""} @click=${()=>this._view="3d"} title="3D">${zt("cube",15)}</button>
                    <button class=${this._view==="2d"?"on":""} @click=${()=>this._view="2d"} title="2D Live">${zt("map",15)}</button>
                    ${r.length>1?V`<select @change=${l=>this._floor=l.target.value}>
                          ${this._view==="3d"?V`<option value="all" ?selected=${this._floor==="all"}>Alle Etagen</option>`:X}
                          ${r.map(l=>V`<option value=${l.id} ?selected=${l.id===o}>${l.name}</option>`)}
                        </select>`:X}
                  </div>`:X}
              ${t.rooms?V`<p3d-roombar
                    .plan=${n}
                    .floors=${o==="all"?r:[a]}
                    .hass=${this.hass}
                    .active=${this._room}
                    @focus-room=${this._onFocusRoom}
                  ></p3d-roombar>`:X}
            </div>`:X}
        ${this._renderRoomPanel()}
      </ha-card>
    `}_renderRoomPanel(){if(!this._roomPanel||!this._plan)return X;for(let t of this._plan.floors){let e=t.rooms.find(n=>n.id===this._roomPanel);if(e)return V`<p3d-roompanel overlay .hass=${this.hass} .floor=${t} .room=${e} @close=${()=>this._roomPanel=null}></p3d-roompanel>`}return X}};_e(fo,"properties",{hass:{attribute:!1},_config:{state:!0},_plan:{state:!0},_err:{state:!0},_view:{state:!0},_floor:{state:!0},_room:{state:!0},_roomPanel:{state:!0}}),_e(fo,"styles",[_r,Re`
      :host {
        display: block;
        height: 100%;
      }
      ha-card {
        display: block;
        position: relative;
        overflow: hidden;
        height: 100%;
        min-height: 160px;
        background: #0c121b;
        border-radius: var(--ha-card-border-radius, 12px);
      }
      ha-card.day {
        background: #e9ecf3;
      }
      .stage {
        position: absolute;
        inset: 0;
        display: flex;
      }
      .stage > * {
        flex: 1;
      }
      .msg {
        padding: 18px;
        color: var(--p3d-muted);
      }
      .top {
        position: absolute;
        top: 10px;
        left: 10px;
        right: 10px;
        display: flex;
        align-items: center;
        gap: 6px;
        z-index: 3;
        pointer-events: none;
      }
      .top > * {
        pointer-events: auto;
      }
      .bar {
        display: flex;
        gap: 5px;
        flex: none;
      }
      .bar button,
      .bar select {
        height: 32px;
        border-radius: 9px;
        border: 1px solid var(--p3d-border);
        background: color-mix(in srgb, var(--p3d-panel) 86%, transparent);
        color: var(--p3d-text);
        backdrop-filter: blur(8px);
        font-weight: 600;
      }
      .bar button {
        width: 34px;
        display: grid;
        place-items: center;
        padding: 0;
      }
      .bar select {
        width: auto;
        padding: 0 8px;
      }
      .bar button.on {
        background: var(--p3d-accent);
        border-color: var(--p3d-accent);
        color: var(--p3d-accent-ink);
      }
      p3d-roompanel {
        position: absolute;
        top: 52px;
        right: 10px;
        bottom: 10px;
        width: min(330px, calc(100% - 20px));
        z-index: 4;
      }
      p3d-roombar {
        flex: 1;
        min-width: 0;
        --p3d-panel: color-mix(in srgb, #131e2c 86%, transparent);
      }
      :host([ui='light']) p3d-roombar {
        --p3d-panel: color-mix(in srgb, #ffffff 88%, transparent);
      }
      p3d-roombar::part(bar) {
        padding: 0 2px;
        mask-image: linear-gradient(90deg, #000 calc(100% - 18px), transparent 100%);
      }
    `]);var po=class extends Se{setConfig(t){this._config={...t}}updated(t){t.has("hass")&&this.hass&&!this._plans&&this._loadPlans()}async _loadPlans(){try{this._plans=(await Me.list(this.hass)).plans;let t=this._config.plan||this._plans[0]?.id;!this._config.plan&&t&&this._set("plan",t),this._loadFloors(t)}catch{this._plans=[]}}async _loadFloors(t){if(t)try{let e=await Me.get(this.hass,t);this._floors=(e.floors||[]).map(n=>({id:n.id,name:n.name}))}catch{this._floors=[]}}_set(t,e){let n={...this._config,[t]:e};(e===""||e===void 0)&&delete n[t],this._config=n,t==="plan"&&this._loadFloors(e),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:n},bubbles:!0,composed:!0}))}render(){if(!this._config)return X;let t={...rp,...this._config},e=(i,r,o)=>V`<label class="field"><span>${i}</span>
      <select @change=${a=>this._set(r,a.target.value)}>
        ${o.map(([a,l])=>V`<option value=${a} ?selected=${String(t[r])===String(a)}>${l}</option>`)}
      </select></label>`,n=(i,r)=>V`<label class="check"><input type="checkbox" .checked=${!!t[r]} @change=${o=>this._set(r,o.target.checked)} /> ${i}</label>`;return V`
      <div class="ed">
        ${e("Grundriss","plan",(this._plans||[]).map(i=>[i.id,i.name]))}
        <div class="grid2">
          ${e("Ansicht","view",[["3d","3D"],["2d","2D Live"]])}
          ${e("Etage","floor",[["all","Alle"],...(this._floors||[]).map(i=>[i.id,i.name])])}
        </div>
        <div class="grid2">
          ${e("Look","theme",[["","wie im Plan"],["neon","Neon"],["day","Hell"]])}
          ${e("Qualit\xE4t","quality",[["auto","Automatisch"],["high","Hoch"],["low","Niedrig (Tablet)"]])}
        </div>
        <div class="grid2">
          ${e("W\xE4nde","walls",[["full","Volle H\xF6he"],["low","Niedrig (Puppenhaus)"],["off","Aus"]])}
          ${e("Kamera","camera",[["iso","Schr\xE4g"],["top","Von oben"]])}
        </div>
        <div class="grid2">
          <label class="field"><span>Höhe (px)</span>
            <input type="number" min="160" step="20" .value=${String(t.height)} ?disabled=${t.fill} @change=${i=>this._set("height",Number(i.target.value))} /></label>
          ${e("Antippen","tap_action",[["toggle","Schalten"],["more-info","Details"],["none","Nichts"]])}
        </div>
        ${n("Raumnamen anzeigen","labels")}
        ${n("Umschalter 2D/3D anzeigen","switcher")}
        ${n("Raumleiste anzeigen (Klick zoomt auf den Raum)","rooms")}
        ${n("Raum-Steuerung beim Antippen eines Raums","room_panel")}
        ${n("Ganze H\xF6he f\xFCllen (Panel-Ansicht)","fill")}
      </div>
    `}};_e(po,"properties",{hass:{attribute:!1},_config:{state:!0},_plans:{state:!0},_floors:{state:!0}}),_e(po,"styles",[_r,Re`
      :host {
        --p3d-text: var(--primary-text-color, #c0caf5);
        --p3d-muted: var(--secondary-text-color, #8a90a2);
        --p3d-bg-deep: var(--card-background-color, #13141c);
        --p3d-border: var(--divider-color, #2f3549);
        --p3d-panel: var(--card-background-color, #131e2c);
        --p3d-panel-2: var(--secondary-background-color, #1a2738);
        --p3d-accent: var(--primary-color, #2ec4b0);
        --p3d-accent-soft: transparent;
        color: var(--p3d-text);
      }
      .ed {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
      }
    `]);customElements.get("plan3d-card")||customElements.define("plan3d-card",fo);customElements.get("plan3d-card-editor")||customElements.define("plan3d-card-editor",po);window.customCards=window.customCards||[];window.customCards.some(s=>s.type==="plan3d-card")||window.customCards.push({type:"plan3d-card",name:"3DPlan",description:"3D-Grundriss mit Lichtern, Fenstern und Anwesenheit live",preview:!1,documentationURL:"https://github.com/remiind/3dplan"});var tb="0.9.1";window.__plan3dLogged||(window.__plan3dLogged=!0,console.info(`%c 3DPlan %c ${tb} `,"background:#7aa2f7;color:#13141c;font-weight:700;border-radius:3px 0 0 3px","background:#24283b;color:#c0caf5;border-radius:0 3px 3px 0"));
