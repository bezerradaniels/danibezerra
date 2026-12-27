const n="contato_rascunho",o="catalogo_loja",f=40;function a(t){try{return window.sessionStorage.getItem(t)??""}catch{return""}}function c(t,e){try{e?window.sessionStorage.setItem(t,e):window.sessionStorage.removeItem(t)}catch{}}function m(){try{return JSON.parse(a(n)||"{}")}catch{return{}}}const S=t=>c(n,t?JSON.stringify(t):""),g=()=>a(o).slice(0,40),d=t=>c(o,t.trim());function u(t){var r;const e=m(),s="Nome da loja: ";if(!t.trim()||e.mensagem&&!e.mensagem.startsWith(s))return;const i=((r=e.mensagem)==null?void 0:r.split(`
`).slice(1).join(`
`))??"";S({...e,mensagem:`${s}${t.trim()}
${i}`})}export{f as S,m as a,S as b,u as d,g as r,d as s};
