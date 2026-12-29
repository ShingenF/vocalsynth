import{t as e}from"./rolldown-runtime.CsN_8e7u.mjs";import{B as t,M as n,R as r,T as i,b as a,c as o,d as s,l as c,v as l,x as u}from"./react.C2ULPHat.mjs";import{E as d,W as f,ft as p,r as m}from"./framer.BVqfuJgo.mjs";function h(e){if(!e||typeof e!=`object`)return null;let t=e;return typeof t.number!=`string`||typeof t.title!=`string`||typeof t.id!=`string`?null:{number:t.number,title:t.title,id:t.id,groupId:typeof t.groupId==`string`?t.groupId:void 0,targetTitle:typeof t.targetTitle==`string`?t.targetTitle:void 0}}function g(e){if(!e?.trim())return w;try{let t=JSON.parse(e),n=typeof t==`string`?JSON.parse(t):t;if(!Array.isArray(n)||n.length===0)return w;let r=n.map(e=>{let t=h(e);if(!t||!e||typeof e!=`object`)return null;let n=e.children;if(n===void 0)return t;if(!Array.isArray(n))return null;let r=n.map(h);return r.some(e=>e===null)?null:{...t,children:r}}),i=r.filter(e=>e!==null);return i.length===r.length?i:w}catch{return w}}function _(e,t){return!e||typeof e!=`object`?t:{fontFamily:e.fontFamily??t.fontFamily,fontSize:e.fontSize??t.fontSize,lineHeight:e.lineHeight??t.lineHeight,letterSpacing:e.letterSpacing??t.letterSpacing}}function v(){return t!==void 0&&typeof t.matchMedia==`function`&&t.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function y(e){return(e??``).replace(/\s+/g,` `).trim()}function b(e){if(typeof document>`u`)return null;let t=document.getElementById(e.id);if(t)return t;let n=Array.from(document.querySelectorAll(`h1, h2, h3`)).filter(t=>y(t.textContent)===(e.targetTitle??e.title));return n.length===1?n[0]:null}function x(e,n=!1,r=.3,i){a(()=>{let a=e.current;if(n||!a||typeof document>`u`)return;let o=a,s=/* @__PURE__ */ new Map,c=/* @__PURE__ */ new Set,l=/* @__PURE__ */ new Set,u=!1,d=document.createElement(`canvas`);d.width=d.height=1;let f=d.getContext(`2d`,{willReadFrequently:!0});if(!f)return;let p=!1,m=0,h=()=>{!p&&!m&&(m=t.setTimeout(y,80))},g=e=>{if(!e)return null;if(s.has(e))return s.get(e);s.size>=64&&s.delete(s.keys().next().value),s.set(e,null);let t=new Image;return t.crossOrigin=`anonymous`,c.add(t),l.add(e),t.onload=()=>{if(c.delete(t),l.delete(e),!p)try{let n=document.createElement(`canvas`),r=Math.min(1,96/Math.max(t.naturalWidth,t.naturalHeight));n.width=Math.max(1,Math.round(t.naturalWidth*r)),n.height=Math.max(1,Math.round(t.naturalHeight*r));let i=n.getContext(`2d`,{willReadFrequently:!0});if(!i)return;i.drawImage(t,0,0,n.width,n.height),s.set(e,{data:i.getImageData(0,0,n.width,n.height).data,w:n.width,h:n.height,nw:t.naturalWidth,nh:t.naturalHeight}),h()}catch{}},t.onerror=()=>{c.delete(t),l.delete(e),h()},t.src=e,null},_=(e,t)=>e.endsWith(`%`)?parseFloat(e)*t/100:e===`center`?t/2:e===`right`||e===`bottom`?t:e===`left`||e===`top`?0:parseFloat(e)||0,v=(e,t,n,r,i)=>{let a=e instanceof HTMLImageElement,o=a?e.currentSrc||e.src:t.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];if(!o)return null;let s=g(o);if(!s)return l.has(o)&&(u=!0),null;let c=n.width,d=n.height,f=a?t.objectFit:t.backgroundSize;if([`cover`,`contain`,`none`,`scale-down`].includes(f)||!a&&f===`auto`){let e=f===`cover`?Math.max(c/s.nw,d/s.nh):f===`contain`?Math.min(c/s.nw,d/s.nh):f===`scale-down`?Math.min(1,c/s.nw,d/s.nh):1;c=s.nw*e,d=s.nh*e}else if(!a){let e=f.split(` `),t=(e,t)=>e?.endsWith(`%`)?parseFloat(e)*t/100:parseFloat(e);c=t(e[0],n.width),d=t(e[1],n.height),Number.isFinite(c)||(c=Number.isFinite(d)?d*s.nw/s.nh:s.nw),Number.isFinite(d)||(d=c*s.nh/s.nw)}let p=(a?t.objectPosition:t.backgroundPosition).split(` `),m=r-n.left-_(p[0],n.width-c),h=i-n.top-_(p[1]||`50%`,n.height-d);if(!a&&t.backgroundRepeat===`repeat`&&(m=(m%c+c)%c,h=(h%d+d)%d),m<0||h<0||m>=c||h>=d||!c||!d)return null;let v=(Math.min(s.h-1,Math.floor(h/d*s.h))*s.w+Math.min(s.w-1,Math.floor(m/c*s.w)))*4;return[s.data[v],s.data[v+1],s.data[v+2],s.data[v+3]/255]};function y(){if(m=0,p||!o.isConnected)return;let e=/* @__PURE__ */ new Map,t=/* @__PURE__ */ new Map,n=t=>(e.has(t)||e.set(t,getComputedStyle(t)),e.get(t)),a=e=>(t.has(e)||t.set(e,e.getBoundingClientRect()),t.get(e)),s=Array.from(o.querySelectorAll(`a[href], button[data-directory-collapse]`)).filter(e=>{let t=a(e);return t.width>0&&t.height>0&&t.bottom>0&&t.top<innerHeight});if(!s.length)return;let c=Array.from(document.images).filter(e=>!o.contains(e)&&s.some(t=>{let n=a(e),r=a(t);return n.right>r.left&&n.left<r.right&&n.bottom>r.top&&n.top<r.bottom})),l=(e,t)=>{let r=document.elementsFromPoint(e,t).filter(e=>!o.contains(e));for(let i of c){let o=a(i),s=n(i);if(r.includes(i)||s.visibility!==`visible`||s.display===`none`||e<o.left||e>o.right||t<o.top||t>o.bottom)continue;let c=r.findIndex(e=>e.contains(i));c>=0&&r.splice(c,0,i)}let i=[0,0,0],s=0,l=(e,t)=>{let n=e[3]*t*(1-s);i=i.map((t,r)=>t+e[r]*n),s+=n};for(let i of r){if(s>.995)break;let r=n(i);if(r.visibility!==`visible`)continue;let o=Number(r.opacity),c=v(i,r,a(i),e,t);c&&l(c,o),f.clearRect(0,0,1,1),f.fillStyle=r.backgroundColor,f.fillRect(0,0,1,1);let u=f.getImageData(0,0,1,1).data;l([u[0],u[1],u[2],u[3]/255],o)}let u=i.map(e=>{let t=(e+255*(1-s))/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4});return u[0]*.2126+u[1]*.7152+u[2]*.0722},d=i?document.getElementById(i):null,h=d?a(d):null;for(let e of s){if(h){let t=a(e),n=t.top+t.height/2,r=n>=h.top&&n<h.bottom&&t.right>h.left&&t.left<h.right;e.dataset.underlay=r?`dark`:`light`;continue}let t=Array.from(e.querySelectorAll(`[class$='number-glyph'], [class$='label'], [class$='intro-text']`)).filter(e=>{let t=a(e);return t.width>0&&t.height>0&&n(e).visibility===`visible`&&Number(n(e).opacity)>0}),i=(t.length?t.map(a):[a(e)]).flatMap(e=>[.25,.75].map(t=>[e.left+e.width*t,e.top+e.height/2])).slice(0,4).filter(([e,t])=>e>=0&&e<innerWidth&&t>=0&&t<innerHeight);if(!i.length)continue;u=!1;let o=i.map(([e,t])=>l(e,t)).sort((e,t)=>e-t);if(u){e.dataset.underlay||(e.dataset.underlay=`dark`);continue}let s=o[Math.floor(o.length/2)],c=s<r?`dark`:s>r+.08?`light`:e.dataset.underlay||(s<r+.04?`dark`:`light`);e.dataset.underlay!==c&&(e.dataset.underlay=c)}}let b=new ResizeObserver(h);b.observe(o),b.observe(document.body);let x=[`scroll`,`resize`,`load`,`transitionend`,`animationend`];return x.forEach(e=>t.addEventListener(e,h,{capture:!0,passive:!0})),o.addEventListener(`pointerover`,h),o.addEventListener(`focusin`,h),h(),()=>{p=!0,clearTimeout(m),b.disconnect(),x.forEach(e=>t.removeEventListener(e,h,!0)),o.removeEventListener(`pointerover`,h),o.removeEventListener(`focusin`,h),c.forEach(e=>{e.onload=e.onerror=null}),s.clear(),o.querySelectorAll(`[data-underlay]`).forEach(e=>e.removeAttribute(`data-underlay`))}},[e,n,r,i])}function S(e,n=!1){a(()=>{let r=e.current;if(n||!r)return;let i,a=!1,o=()=>{r.removeAttribute(`data-sleeping`),clearTimeout(i),i=setTimeout(()=>{!a&&!r.contains(document.activeElement)&&(r.dataset.sleeping=`true`)},1e3)},s=()=>{a=!0,o()},c=()=>{a=!1,o()};return t.addEventListener(`wheel`,o,{passive:!0}),t.addEventListener(`scroll`,o,{passive:!0,capture:!0}),r.addEventListener(`pointerenter`,s),r.addEventListener(`pointermove`,o),r.addEventListener(`pointerleave`,c),r.addEventListener(`focusin`,o),r.addEventListener(`focusout`,o),r.addEventListener(`click`,o),o(),()=>{clearTimeout(i),t.removeEventListener(`wheel`,o),t.removeEventListener(`scroll`,o,!0),r.removeEventListener(`pointerenter`,s),r.removeEventListener(`pointermove`,o),r.removeEventListener(`pointerleave`,c),r.removeEventListener(`focusin`,o),r.removeEventListener(`focusout`,o),r.removeEventListener(`click`,o),r.removeAttribute(`data-sleeping`)}},[e,n])}function C({labelFont:e,numberFont:r,chaptersJson:i,inactiveColor:c=T.inactive,activeColor:d=T.active,hoverColor:f=T.hover,tooltipBackground:m=T.tooltipBackground,tooltipColor:h=T.tooltipText}){let y=n(()=>g(i),[i]),C=n(()=>y.flatMap((e,t)=>[e,...e.children??[]].map(e=>({...e,parentIndex:t}))),[y]),w=p(),j=u(null);S(j,w);let M=y.some(e=>e.id.startsWith(`witness-`)),N=y.some(e=>e.id.startsWith(`rossi-`));x(j,w,.3,M?`witness-directory-dark-hero`:N?`rossi-directory-dark-hero`:void 0);let[P,F]=l(!1),[I,L]=l(!1),[R,z]=l(-1),[B,V]=l(null),[H,U]=l(null),[W,G]=l(null),[K,q]=l(null);a(()=>{if(w||t===void 0||typeof document>`u`)return;let e=document.body;if(!e)return;let n=!1,r=null,i=!0,a=[],o=[],s=null,c=null,l=/* @__PURE__ */ new Map,u=()=>t.scrollY||t.pageYOffset||0,d=()=>Math.min(D,Math.max(E,t.innerHeight*.28)),f=()=>{if(n||o.length!==C.length)return;let r=u()+d(),i=-1,a=null;for(let e=0;e<o.length&&o[e].y<=r;e+=1)i=o[e].parentIndex,a=o[e].id;let s=document.documentElement,c=Math.max(s?.scrollHeight??0,e.scrollHeight??0),l=u()+t.innerHeight;c>t.innerHeight&&l>=c-O&&(i=y.length-1,a=y[i].id),G(e=>e===a?e:a),z(e=>e===i?e:i)},p=()=>{n||a.length!==C.length||(o=a.map((e,t)=>({y:e.getBoundingClientRect().top+u(),parentIndex:C[t].parentIndex,id:C[t].id})).sort((e,t)=>e.y-t.y),i=!1)},m=(e=!1)=>{i||=e,r===null&&(r=t.requestAnimationFrame(()=>{r=null,i&&p(),f()}))},h=()=>{let t=C.map(e=>{let t=b(e);return t&&!t.id&&(t.id=e.id,l.set(t,e.id)),t});return!t.some(e=>e===null)&&(a=t,m(!0),s?.disconnect(),typeof ResizeObserver<`u`&&(c=new ResizeObserver(()=>m(!0)),c.observe(e),a.forEach(e=>c?.observe(e))),!0)},g=()=>m(),_=()=>m(!0),v=()=>m(!0),x=()=>m(!0);return t.addEventListener(`scroll`,g,{passive:!0}),t.addEventListener(`resize`,_),t.addEventListener(`load`,v),t.addEventListener(`popstate`,x),!h()&&typeof MutationObserver<`u`&&(s=new MutationObserver(()=>{h()}),s.observe(e,{childList:!0,subtree:!0})),()=>{n=!0,r!==null&&t.cancelAnimationFrame(r),s?.disconnect(),c?.disconnect(),l.forEach((e,t)=>{t.id===e&&t.removeAttribute(`id`)}),t.removeEventListener(`scroll`,g),t.removeEventListener(`resize`,_),t.removeEventListener(`load`,v),t.removeEventListener(`popstate`,x)}},[w,y,C]);let J=(e,n)=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||t===void 0||typeof document>`u`)return;let r=n.id===`light-intro`?document.documentElement:b(n);if(!r)return;e.preventDefault();let i=n.id===`light-intro`?0:Math.max(0,r.getBoundingClientRect().top+(t.scrollY||t.pageYOffset||0)-k);t.scrollTo({top:i,behavior:v()?`auto`:`smooth`}),t.history.replaceState(t.history.state,``,`${t.location.pathname}${t.location.search}#${n.id}`)},Y=(e,t)=>{e.key===`Escape`&&(e.preventDefault(),q(t))},X=_(e,{fontFamily:`"SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif`,fontSize:14,lineHeight:1.6,letterSpacing:`0em`}),Z=_(r,{fontFamily:`"SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace`,fontSize:15,lineHeight:1.2,letterSpacing:`0em`}),Q={position:`relative`,width:`100%`,height:`auto`,overflow:`visible`,pointerEvents:`none`,"--light-label-family":X.fontFamily,"--light-label-size":typeof X.fontSize==`number`?`${X.fontSize}px`:X.fontSize,"--light-label-line-height":X.lineHeight,"--light-label-tracking":X.letterSpacing,"--light-number-family":Z.fontFamily,"--light-number-size":typeof Z.fontSize==`number`?`${Z.fontSize}px`:Z.fontSize,"--light-number-line-height":Z.lineHeight,"--light-number-tracking":Z.letterSpacing,"--light-inactive":c,"--light-dark-inactive":M||N?`var(--token-2f39f22e-d2ac-4d62-8cb5-50554f2005af, #E6E6E6)`:`var(--token-e9d26f19-eae7-4bbc-ba09-d756d176e10d, #B3B3B3)`,"--light-active":d,"--light-hover":f,"--light-tooltip-background":m,"--light-tooltip-color":h};return/*#__PURE__*/ s(`div`,{ref:j,"data-manual-compact":P?`true`:void 0,className:`light-chapter-directory`,"data-static-renderer":w?`true`:void 0,style:Q,children:[/*#__PURE__*/ o(`style`,{children:A}),/*#__PURE__*/ o(`nav`,{className:`light-chapter-directory__nav`,"data-shingen-scrollbar":`native`,"data-collapse-held":I?`true`:void 0,onPointerLeave:()=>L(!1),"aria-label":`Chapter directory`,children:/*#__PURE__*/ s(`div`,{className:`light-chapter-directory__plane`,children:[/*#__PURE__*/ o(`div`,{className:`light-chapter-directory__halo`,"aria-hidden":`true`}),/*#__PURE__*/ s(`ol`,{className:`light-chapter-directory__list`,children:[/*#__PURE__*/ o(`li`,{className:`light-chapter-directory__item`,"data-active":R===-1?`true`:`false`,children:/*#__PURE__*/ o(`a`,{className:`light-chapter-directory__link`,href:`#light-intro`,"aria-label":`Intro`,"aria-current":R===-1?`location`:void 0,onClick:e=>J(e,{number:``,title:`INTRO`,id:`light-intro`}),children:/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__intro-text`,children:`INTRO`})})}),y.map((e,t)=>{let n=e.groupId??e.id,r=e=>e!==null&&e>=0&&(y[e]?.groupId??y[e]?.id)===n,i=r(R),a=r(B)||r(H),c=i||a;return/*#__PURE__*/ s(`li`,{className:`light-chapter-directory__item`,"data-active":i?`true`:`false`,"data-group-hover":a?`true`:void 0,onPointerEnter:()=>V(t),onPointerLeave:()=>V(null),onFocusCapture:e=>{e.target.matches(`:focus-visible`)&&U(t)},onBlurCapture:e=>{e.currentTarget.contains(e.relatedTarget)||U(null)},children:[/*#__PURE__*/ s(`a`,{className:`light-chapter-directory__link`,href:`#${e.id}`,"aria-label":`${e.number} ${e.title}`,title:e.title,"aria-current":i?`location`:void 0,"aria-expanded":e.children?c:void 0,"aria-controls":e.children?`${e.id}-subsections`:void 0,"data-tooltip-dismissed":K===e.id?`true`:void 0,onClick:t=>J(t,e),onPointerEnter:()=>q(null),onFocus:()=>q(null),onKeyDown:t=>Y(t,e.id),children:[/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__number`,"aria-hidden":`true`,children:/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__number-glyph`,children:e.number})}),/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__label`,"aria-hidden":`true`,children:e.title}),/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__tooltip`,"aria-hidden":`true`,children:e.title})]}),e.children&&/*#__PURE__*/ o(`div`,{className:`light-chapter-directory__subgroup`,id:`${e.id}-subsections`,children:/*#__PURE__*/ o(`ol`,{className:`light-chapter-directory__sublist`,"aria-label":`${e.title} subsections`,children:e.children.map(e=>/*#__PURE__*/ o(`li`,{children:/*#__PURE__*/ s(`a`,{className:`light-chapter-directory__sublink`,href:`#${e.id}`,"aria-label":`${e.number} ${e.title}`,"aria-current":W===e.id?`location`:void 0,"data-tooltip-dismissed":K===e.id?`true`:void 0,onClick:t=>J(t,e),onPointerEnter:()=>q(null),onFocus:()=>q(null),onKeyDown:t=>Y(t,e.id),children:[/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__subnumber`,"aria-hidden":`true`,children:/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__subnumber-glyph`,children:e.number})}),/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__sublabel`,"aria-hidden":`true`,children:e.title}),/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__tooltip`,"aria-hidden":`true`,children:e.title})]})},e.id))})})]},`${e.id}-${e.number}`)}),/*#__PURE__*/ o(`li`,{className:`light-chapter-directory__collapse-row`,children:/*#__PURE__*/ s(`button`,{type:`button`,className:`light-chapter-directory__collapse`,"data-directory-collapse":`true`,"aria-label":P?`Expand chapter directory`:`Collapse chapter directory`,"aria-expanded":!P,title:P?`Expand`:`Collapse`,onClick:e=>{F(!P),L(!P),V(null),U(null),e.currentTarget.blur()},children:[/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__collapse-arrow`,"aria-hidden":`true`,children:P?`→`:`←`}),/*#__PURE__*/ o(`span`,{className:`light-chapter-directory__collapse-label`,children:P?`Expand`:`Collapse`})]})})]})]})})]})}var w,T,E,D,O,k,A;function j(){return(j=e((()=>{r(),c(),i(),f(),w=[{number:`00`,title:`Chapter`,id:`light-chapter-00`}],T={inactive:`var(--token-3b0a4418-df5d-4a3a-b777-83f6bbc64b86, #808080)`,active:`#333333`,hover:`#333333`,tooltipBackground:`#F2F2F2`,tooltipText:`#1A1A1A`},E=160,D=240,O=24,k=128,A=`
    .light-chapter-directory__list { opacity: 1; transition: opacity 300ms ease; }
    .light-chapter-directory[data-sleeping="true"] .light-chapter-directory__list { opacity: .5; }
    .light-chapter-directory :is(a, button)[data-underlay="dark"] {
        --light-inactive: var(--light-dark-inactive, var(--token-e9d26f19-eae7-4bbc-ba09-d756d176e10d, #B3B3B3));
        --light-active: var(--token-d18fa4b4-ba70-4633-b19a-9cea1b7aa043, #FFFFFF);
        --light-hover: var(--token-d18fa4b4-ba70-4633-b19a-9cea1b7aa043, #FFFFFF);
    }
    .light-chapter-directory :is(a, button)[data-underlay="light"] {
        --light-inactive: var(--token-3b0a4418-df5d-4a3a-b777-83f6bbc64b86, #808080);
        --light-active: var(--token-fbd3fef8-b9b5-4475-9f63-fe16aa610ada, #4D4D4D);
        --light-hover: var(--token-fbd3fef8-b9b5-4475-9f63-fe16aa610ada, #4D4D4D);
    }
    .light-chapter-directory__nav {
        position: relative;
        left: 0;
        top: -24px;
        width: max-content;
        height: auto;
        box-sizing: content-box;
        padding: 24px 100px 112px 16px;
        max-height: calc(100dvh - 244px);
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
        pointer-events: none;
        transition: width 480ms cubic-bezier(.22, 1, .36, 1);
    }
    .light-chapter-directory__nav::-webkit-scrollbar { display: none; }
    .light-chapter-directory__nav::before {
        content: "";
        position: absolute;
        left: 0;
        width: 16px;
        top: 0;
        bottom: 0;
        pointer-events: auto;
    }
    .light-chapter-directory__halo {
        position: absolute;
        inset: -20px -16px -96px -96px;
        border-radius: 80px;
        overflow: hidden;
        pointer-events: none;
        background: transparent;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        mask-image: linear-gradient(to right, transparent 16px, #000 64px, #000 calc(100% - 40px), transparent), linear-gradient(to bottom, transparent, #000 56px, #000 calc(100% - 56px), transparent);
        -webkit-mask-image: linear-gradient(to right, transparent 16px, #000 64px, #000 calc(100% - 40px), transparent), linear-gradient(to bottom, transparent, #000 56px, #000 calc(100% - 56px), transparent);
        mask-composite: intersect;
        -webkit-mask-composite: source-in;
    }
    .light-chapter-directory__plane {
        position: relative;
        width: max-content;
        pointer-events: auto;
        transform: translateX(0) perspective(600px) rotateY(24deg) scale(.96);
        transform-origin: left center;
        transition: transform 480ms cubic-bezier(.22, 1, .36, 1);
        overflow: visible;
    }
    .light-chapter-directory__list {
        position: relative;
        width: max-content;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .light-chapter-directory__number-glyph,
    .light-chapter-directory__subnumber-glyph {
        display: inline-block;
        transform-origin: center;
        transition: transform 480ms cubic-bezier(.22, 1, .36, 1);
    }
    .light-chapter-directory__item {
        position: relative;
        width: 100%;
        color: var(--light-inactive);
    }
    .light-chapter-directory__link {
        position: relative;
        display: flex;
        width: 100%;
        height: var(--light-row-size, 44px);
        align-items: center;
        color: var(--light-inactive);
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        transition: height 300ms cubic-bezier(.22, 1, .36, 1), color 180ms ease;
    }
    .light-chapter-directory__number {
        display: block;
        width: max-content;
        min-width: 44px;
        box-sizing: border-box;
        padding-right: 6px;
        flex-shrink: 0;
        color: inherit;
        font-family: var(--light-number-family);
        font-size: calc(var(--light-number-size) + var(--light-size-step, 0px));
        font-weight: 400;
        line-height: var(--light-number-line-height);
        letter-spacing: var(--light-number-tracking);
        text-align: center;
        transition: font-size 300ms cubic-bezier(.22, 1, .36, 1);
    }
    .light-chapter-directory__intro-text {
        padding-left: 10px;
        color: inherit;
        font-family: var(--light-label-family);
        font-size: calc(var(--light-label-size) + var(--light-size-step, 0px));
        line-height: var(--light-label-line-height);
        transition: font-size 300ms cubic-bezier(.22, 1, .36, 1);
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) .light-chapter-directory__intro-text {
        font-size: calc(var(--light-label-size) + var(--light-size-step, 0px) + 2px);
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) .light-chapter-directory__intro-text { font-weight: 700; }
    .light-chapter-directory__label {
        display: block;
        flex-shrink: 0;
        color: inherit;
        font-family: var(--light-label-family);
        font-size: calc(var(--light-label-size) + var(--light-size-step, 0px));
        font-weight: 400;
        line-height: var(--light-label-line-height);
        letter-spacing: var(--light-label-tracking);
        transition: font-size 300ms cubic-bezier(.22, 1, .36, 1);
    }
    .light-chapter-directory__item[data-active="true"] > .light-chapter-directory__link {
        color: var(--light-active);
    }
    .light-chapter-directory__item[data-group-hover="true"] > .light-chapter-directory__link,
    .light-chapter-directory__item:hover > .light-chapter-directory__link,
    .light-chapter-directory__link:focus-visible {
        color: var(--light-active);
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) > .light-chapter-directory__link {
        height: var(--light-emphasis-row-size, 52px);
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) > .light-chapter-directory__link .light-chapter-directory__label {
        font-size: calc(var(--light-label-size) + var(--light-size-step, 0px) + 2px);
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) > .light-chapter-directory__link .light-chapter-directory__number {
        font-size: calc(var(--light-number-size) + var(--light-size-step, 0px) + 2px);
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) > .light-chapter-directory__link :is(.light-chapter-directory__number, .light-chapter-directory__label) {
        font-weight: 700;
    }
    .light-chapter-directory a:focus-visible {
        outline: 1px solid var(--light-hover);
        outline-offset: 2px;
        border-radius: 2px;
    }
    .light-chapter-directory__subgroup {
        display: grid;
        grid-template-rows: 0fr;
        visibility: hidden;
        transition: grid-template-rows 300ms cubic-bezier(.22, 1, .36, 1), visibility 300ms;
    }
    .light-chapter-directory__sublist {
        min-height: 0;
        margin: 0;
        padding: 0;
        overflow: hidden;
        list-style: none;
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) > .light-chapter-directory__subgroup {
        grid-template-rows: 1fr;
        visibility: visible;
    }
    .light-chapter-directory__item:is([data-active="true"], [data-group-hover="true"], :hover, :has(a:focus-visible)) > .light-chapter-directory__subgroup > .light-chapter-directory__sublist {
        overflow: visible;
    }
    .light-chapter-directory__sublink {
        position: relative;
        display: block;
        box-sizing: border-box;
        min-height: 44px;
        padding: 8px 0 8px 44px;
        color: var(--light-inactive);
        font-family: var(--light-label-family);
        font-size: var(--light-sub-label-size, 14px);
        font-weight: 400;
        line-height: 1.45;
        text-decoration: none;
        transition: color 180ms ease;
    }
    .light-chapter-directory__subnumber {
        display: block;
        margin-bottom: 4px;
        font-family: var(--light-number-family);
        font-size: 15px;
        text-align: left;
        white-space: nowrap;
    }
    .light-chapter-directory__sublabel { display: block; width: 184px; }
    .light-chapter-directory__sublink[aria-current="location"] { color: var(--light-active); }
    .light-chapter-directory__sublink:is(:hover, :focus-visible) { color: var(--light-hover); }
    .light-chapter-directory__tooltip {
        position: absolute;
        top: 50%;
        left: 52px;
        z-index: 2;
        display: block;
        padding: 8px 12px;
        color: var(--light-tooltip-color);
        background: var(--light-tooltip-background);
        border-radius: 16px;
        font-family: var(--light-label-family);
        font-size: 14px;
        font-weight: 400;
        line-height: 1.2;
        white-space: nowrap;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(-50%) translateX(-4px);
        transition: opacity 180ms ease, transform 180ms ease, visibility 180ms ease;
    }
    .light-chapter-directory__tooltip::before {
        position: absolute;
        top: 50%;
        left: -10px;
        width: 10px;
        height: 44px;
        content: "";
        transform: translateY(-50%);
    }
    .light-chapter-directory a:is(:hover, :focus-visible):not([data-tooltip-dismissed="true"]) > .light-chapter-directory__tooltip {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateY(-50%) translateX(0);
    }
    @media (min-width: 1200px) {
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__halo { right: -96px;  }
        .light-chapter-directory__tooltip { display: none; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__plane {
            transform: translateX(0) perspective(800px) rotateY(0deg) scale(1);
        }
    }
    @media (min-width: 1200px) and (max-width: 1599px) {
        .light-chapter-directory__nav {
            --light-row-size: 48px;
            --light-emphasis-row-size: 58px;
        }
        .light-chapter-directory__plane {
            transform: translateX(-16px) perspective(800px) rotateY(30deg) scale(1);
        }
        .light-chapter-directory__number-glyph { transform: scale(1.3, 1.1); }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__number-glyph { transform: none; }
    }
    @media (min-width: 1440px) and (max-width: 1599px) {
        .light-chapter-directory__plane {
            transform: translateX(-16px) perspective(800px) rotateY(34deg) scale(1);
        }
    }
    @media (min-width: 1600px) {
        .light-chapter-directory__nav {
            --light-row-size: 52.8px;
            --light-emphasis-row-size: 62.4px;
            --light-size-step: 2px;
            --light-sub-label-size: 15px;
        }
    }
    @media (min-width: 1200px) and (max-width: 1439px) {
        .light-chapter-directory__nav { width: 56px; }
        .light-chapter-directory__plane, .light-chapter-directory__list { width: 56px; }
        .light-chapter-directory__label,
        .light-chapter-directory__sublabel { display: none; }
        .light-chapter-directory__number {
            box-sizing: border-box;
            padding-left: 10px;
            text-align: left;
        }
        .light-chapter-directory__number-glyph,
        .light-chapter-directory__subnumber-glyph { transform-origin: left center; }
        .light-chapter-directory__subnumber-glyph { transform: scale(1.3, 1.1); }
        .light-chapter-directory__sublink { padding: 8px 0 8px 10px; }
        .light-chapter-directory__subnumber { margin-bottom: 0; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) { width: max-content; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) :is(.light-chapter-directory__plane, .light-chapter-directory__list) { width: max-content; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__label,
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__sublabel { display: block; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__number { padding-left: 0; text-align: center; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__subnumber-glyph { transform: none; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__sublink { padding-left: 44px; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__subnumber { margin-bottom: 4px; }
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__halo {
            opacity: 1;
            visibility: visible;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
        }
    }
    @media (max-width: 1199px) {
        .light-chapter-directory__nav { display: none; }
    }
    .light-chapter-directory[data-static-renderer="true"] .light-chapter-directory__nav {
        display: block; width: max-content; max-height: none; overflow: visible;
        --light-row-size: 44px; --light-emphasis-row-size: 52px;
    }
    .light-chapter-directory[data-static-renderer="true"] :is(.light-chapter-directory__label, .light-chapter-directory__sublabel) { display: block; }
    .light-chapter-directory[data-static-renderer="true"] .light-chapter-directory__plane { transform: none; width: max-content; }
    .light-chapter-directory[data-static-renderer="true"] .light-chapter-directory__list { width: max-content; }
    .light-chapter-directory[data-static-renderer="true"] .light-chapter-directory__sublink { padding: 8px 0 8px 10px; }
    @media (prefers-reduced-motion: reduce) {
        .light-chapter-directory *, .light-chapter-directory *::before { transition-duration: 0ms !important; }
        .light-chapter-directory__number-glyph,
        .light-chapter-directory__subnumber-glyph,
        .light-chapter-directory__plane,
        .light-chapter-directory__nav:is(:hover, :has(a:focus-visible)) .light-chapter-directory__plane { transform: none; width: max-content; }
    .light-chapter-directory[data-static-renderer="true"] .light-chapter-directory__list { width: max-content; }
    }
    .light-chapter-directory__collapse {
        appearance: none; border: 0; background: none; padding: 0;
        display: flex; align-items: center; width: 100%; min-height: 48px;
        color: var(--light-inactive); cursor: pointer; text-align: left;
    }
    .light-chapter-directory__collapse:is(:hover, :focus-visible) { color: var(--light-active); }
    .light-chapter-directory__collapse-arrow { width: 44px; min-width: 44px; box-sizing: border-box; padding-right: 6px; text-align: center; font-family: var(--light-number-family); font-size: calc(var(--light-number-size) + var(--light-size-step, 0px) + 11px);  font-weight: 700;}
    .light-chapter-directory__collapse-label { font-family: var(--light-label-family); font-size: calc(var(--light-label-size) + var(--light-size-step, 0px)); line-height: var(--light-label-line-height); }
    .light-chapter-directory__collapse:focus-visible { outline: 1px solid currentColor; outline-offset: -2px; }
    @media (min-width: 1200px) {
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav, .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__plane, .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__list { width: 56px; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__plane { transform: translateX(-16px) perspective(800px) rotateY(30deg) scale(1); }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav :is(.light-chapter-directory__label, .light-chapter-directory__sublabel, .light-chapter-directory__collapse-label) { display: none; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__number { padding-left: 10px; text-align: left; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav :is(.light-chapter-directory__number-glyph, .light-chapter-directory__subnumber-glyph) { transform: scale(1.3, 1.1); transform-origin: left center; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__sublink { padding-left: 10px; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__subnumber { margin-bottom: 0; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)), .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) .light-chapter-directory__plane, .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) .light-chapter-directory__list { width: max-content; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) .light-chapter-directory__plane { transform: none; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) :is(.light-chapter-directory__label, .light-chapter-directory__sublabel, .light-chapter-directory__collapse-label) { display: block; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) .light-chapter-directory__number { padding-left: 0; text-align: center; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) :is(.light-chapter-directory__number-glyph, .light-chapter-directory__subnumber-glyph) { transform: none; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) .light-chapter-directory__sublink { padding-left: 44px; }
        .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav:not([data-collapse-held="true"]):is(:hover, :has(a:focus-visible)) .light-chapter-directory__subnumber { margin-bottom: 4px; }
    }
    @media (min-width: 1200px) and (max-width: 1439px) {
        .light-chapter-directory__nav:not(:hover):not(:has(a:focus-visible)) .light-chapter-directory__collapse-label { display: none; }
    }
    @media (prefers-reduced-motion: reduce) { .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav .light-chapter-directory__plane, .light-chapter-directory[data-manual-compact="true"] .light-chapter-directory__nav :is(.light-chapter-directory__number-glyph, .light-chapter-directory__subnumber-glyph) { transform: none; } }

`,d(C,{chaptersJson:{type:m.String,title:`Chapters JSON`,defaultValue:``},labelFont:{type:m.Font,title:`Label Font`,controls:`extended`,defaultValue:{fontSize:14,lineHeight:`1.6em`,letterSpacing:`0em`,variant:`Regular`},defaultFontType:`sans-serif`},numberFont:{type:m.Font,title:`Number Font`,controls:`extended`,defaultValue:{fontSize:15,lineHeight:`1.2em`,letterSpacing:`0em`},defaultFontType:`monospace`},inactiveColor:{type:m.Color,title:`Inactive`,defaultValue:T.inactive},activeColor:{type:m.Color,title:`Active`,defaultValue:T.active},hoverColor:{type:m.Color,title:`Hover`,defaultValue:T.hover},tooltipBackground:{type:m.Color,title:`Tooltip Background`,defaultValue:T.tooltipBackground},tooltipColor:{type:m.Color,title:`Tooltip Text`,defaultValue:T.tooltipText}})})))()}export{j as n,C as t};
//# sourceMappingURL=LightChapterDirectory.dDsSr3Zz.mjs.map