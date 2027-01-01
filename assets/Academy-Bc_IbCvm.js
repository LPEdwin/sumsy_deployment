import{a4 as T,r as m,au as N,j as n,av as S,m as h,aw as A}from"./index-CYf8h0af.js";import{G as F}from"./GameButton-qwsa7gze.js";import{F as O,s as B,a as E,b as P}from"./ForestPuzzle-BKSQXeMP.js";const G=`[ridge]
Lapöge: Ich glaube, hier gibt es eine geheime Matheschule. Aber wo?

[ban]
Lapöge: Dabei habe ich das Rechnen doch verboten!

[scope]
Lapöge: Da ist die Bäckerei. Da ist das Kino. Aber wo ist die Schule?

[lost]
Lapöge: Ich habe in jedes Fenster geschaut. Da drüben sind doch nur Tannen!

[boast]
Lapöge: Und selbst wenn! Ohne meine Mathematik nützt ihnen die Schule sowieso nichts!

[melon]
Mr. Melon: Was für ein Ausblick …
Mr. Melon: Hm … ich bin mir nicht sicher, aber ich glaube, da ist was!

[outside]
Die geheime Schule
Das Dach sieht vom Tal aus wie die Spitze einer Tanne.

[inside]
Monsieur Croissant: Oh là là! Besuch? Und das in diesen Zeiten!

[teacher]
Monsieur Croissant: Willkommen in L’École! Das spricht man „Le-koll“ aus und bedeutet Schule.
Monsieur Croissant: Lapöge hält sich für ein Genie. Aber Französisch kann er nicht. Ha!
Monsieur Croissant: Manche sagen L’École sei langweilig. Andere finden sie schwierig.
Monsieur Croissant: Ich sage, sie ist wie ein gutes Croissant. Man muss sie nur richtig zubereiten.

[seat]
Dein Platz ist noch frei.
Hier im Wald lernen wir heimlich weiter. Auch wenn Lapöge es verboten hat.
`,k=Object.fromEntries(G.trim().split(/(?=^\[)/m).map(t=>{const[s,...a]=t.trim().split(/\r?\n/);return[s.trim().slice(1,-1),a.join(`
`).trim()]}));function i(t){const s=T(k[t]??"");if(!s.length)throw new Error(`Missing dialogue for [${t}] in lessons/academy/dialogue.txt`);return s}function z(t){const[s,...a]=k[t].split(`
`);return{title:s,text:a.join(" ").trim()}}const o={ridge:i("ridge"),ban:i("ban"),scope:i("scope"),lost:i("lost"),boast:i("boast"),melon:i("melon"),outside:z("outside"),inside:i("inside"),teacher:i("teacher"),seat:z("seat")},U=""+new URL("ridge-Cm9Fdefn.webp",import.meta.url).href,I=""+new URL("ridge-tall-CXXM_jvy.webp",import.meta.url).href,K=""+new URL("outside-tall-CDdIjNsO.webp",import.meta.url).href,W=""+new URL("classroom-DO0tVrLx.webp",import.meta.url).href,_=""+new URL("classroom-tall-BBBS5q3Y.webp",import.meta.url).href,Q=""+new URL("croissant-study-DE8GQvvG.webp",import.meta.url).href,X=""+new URL("croissant-study-tall-CYGo0lec.webp",import.meta.url).href,q=""+new URL("croissant-window-CQQCPo1r.webp",import.meta.url).href,H=""+new URL("croissant-window-tall-CvKuJdqp.webp",import.meta.url).href,V=""+new URL("watch-D8KF2c1e.webp",import.meta.url).href,J=""+new URL("lost-Co92e0s2.webp",import.meta.url).href,Y=""+new URL("melon-back-DpXBXQKJ.webp",import.meta.url).href,Z={ridge:[U,I,"(max-aspect-ratio: 6/5)"],outside:[A,K,"(max-aspect-ratio: 11/10)"],inside:[W,_,"(max-aspect-ratio: 4/5)"],teacher:[Q,X,"(max-aspect-ratio: 1/1)"],window:[q,H,"(max-aspect-ratio: 1/1)"],search:[B,E,P]};function x({scene:t}){const[s,a,p]=Z[t];return n.jsxs("picture",{className:"academy-art","data-scene":t,children:[n.jsx("source",{media:p,srcSet:a}),n.jsx("img",{alt:"",draggable:!1,src:s})]})}const w=o.outside.title,D={ridge:{next:"ban",cue:"page"},ban:{next:"scope",cue:"lensFocus"},scope:{next:"lost",cue:"page"},lost:{next:"boast",cue:"page"},boast:{next:"melon",cue:"swoop"},melon:{next:"puzzle",cue:"page"}};function $({start:t,onBack:s,onFound:a,onComplete:p=s,onEnterLibrary:g,saving:f,error:j,backLabel:L="Karte"}){const[e,y]=m.useState(t),v=m.useRef(null),[c,C]=m.useState(!1),l=e==="inside"||e==="teacher"||e==="seat",M=e==="inside"||e==="outside"?e:"window",R=h("back",e==="seat"?p:s);N(e==="puzzle"?"black":l?"map":"winter"),m.useLayoutEffect(()=>{const r=v.current.getAnimations({subtree:!0}).filter(u=>u.playState==="running"&&u.effect?.getTiming().iterations!==1/0);if(C(!r.length),!r.length)return;let d=!0;return Promise.allSettled(r.map(u=>u.finished)).then(()=>{d&&C(!0)}),()=>{d=!1}},[e]);function b(r,d="page"){return h(d,()=>y(r))}return n.jsxs("section",{className:"academy","data-stage":e,ref:v,"aria-label":w,children:[(e==="puzzle"||e==="outside"&&g)&&n.jsx(F,{back:!0,className:"academy-back",disabled:f,onClick:R,children:L}),e==="puzzle"?n.jsx("div",{inert:!c,children:n.jsx(O,{onFound:a,onContinue:b("outside")})}):e==="outside"||l?n.jsxs(n.Fragment,{children:[n.jsx(x,{scene:M},M),e==="inside"||e==="teacher"?n.jsx(S,{title:w,name:"",saving:!c,silentExit:!0,lines:o[e],continueLabel:"Weiter",onContinue:b(e==="inside"?"teacher":"seat")},e+"-dialogue"):n.jsxs("div",{className:"academy-invite",inert:!c||f,children:[n.jsx("h1",{children:o[e].title}),n.jsx("p",{children:o[e].text}),l&&j&&n.jsx("p",{role:"alert",children:j}),l?n.jsxs("button",{className:"academy-button gold",onClick:R,children:["Zur ",L]}):n.jsx("button",{className:"academy-button gold",onClick:g?h("enter",g):b("inside","enter"),children:"Eintreten"})]},e+"-invite")]}):n.jsxs(n.Fragment,{children:[n.jsx(x,{scene:"ridge"}),e==="scope"?n.jsx("div",{className:"academy-scope","aria-hidden":"true",children:n.jsx("div",{children:n.jsx("img",{src:U,alt:"",draggable:!1})})}):n.jsx("img",{className:"academy-watcher",src:e==="ridge"||e==="ban"?V:J,alt:""}),e==="melon"&&n.jsxs(n.Fragment,{children:[n.jsx("div",{className:"academy-melon",children:n.jsx("img",{src:Y,alt:""})}),n.jsx("div",{className:"academy-blackout","aria-hidden":"true"})]}),n.jsx(S,{title:w,name:"",saving:!c,silentExit:!0,lines:o[e],continueLabel:e==="melon"?"Rätsel starten":"Weiter",onContinue:h(D[e].cue,()=>y(D[e].next))},e)]})]})}const se=Object.freeze(Object.defineProperty({__proto__:null,Academy:$,Painting:x},Symbol.toStringTag,{value:"Module"}));export{$ as A,x as P,se as a,U as b,V as c};
