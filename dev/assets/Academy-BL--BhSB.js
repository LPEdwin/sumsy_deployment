import{a5 as N,r as h,ar as T,j as n,as as S,m as p,at as A}from"./index-BEX4OxEg.js";import{G as F}from"./GameButton-C7jsYQcY.js";import{F as E,s as O,a as B,b as P}from"./ForestPuzzle-B3YvQOYQ.js";const G=`[ridge]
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
`,D=Object.fromEntries(G.trim().split(/(?=^\[)/m).map(t=>{const[s,...a]=t.trim().split(/\r?\n/);return[s.trim().slice(1,-1),a.join(`
`).trim()]}));function i(t){const s=N(D[t]??"");if(!s.length)throw new Error(`Missing dialogue for [${t}] in lessons/academy/dialogue.txt`);return s}function k(t){const[s,...a]=D[t].split(`
`);return{title:s,text:a.join(" ").trim()}}const c={ridge:i("ridge"),ban:i("ban"),scope:i("scope"),lost:i("lost"),boast:i("boast"),melon:i("melon"),outside:k("outside"),inside:i("inside"),teacher:i("teacher"),seat:k("seat")},U=""+new URL("ridge-Cm9Fdefn.webp",import.meta.url).href,I=""+new URL("ridge-tall-CXXM_jvy.webp",import.meta.url).href,K=""+new URL("outside-tall-CDdIjNsO.webp",import.meta.url).href,W=""+new URL("classroom-DO0tVrLx.webp",import.meta.url).href,_=""+new URL("classroom-tall-BBBS5q3Y.webp",import.meta.url).href,Q=""+new URL("croissant-study-DE8GQvvG.webp",import.meta.url).href,X=""+new URL("croissant-study-tall-CYGo0lec.webp",import.meta.url).href,q=""+new URL("croissant-window-CQQCPo1r.webp",import.meta.url).href,H=""+new URL("croissant-window-tall-CvKuJdqp.webp",import.meta.url).href,V=""+new URL("watch-D8KF2c1e.webp",import.meta.url).href,J=""+new URL("lost-Co92e0s2.webp",import.meta.url).href,Y=""+new URL("melon-back-DpXBXQKJ.webp",import.meta.url).href,Z={ridge:[U,I,"(max-aspect-ratio: 6/5)"],outside:[A,K,"(max-aspect-ratio: 11/10)"],inside:[W,_,"(max-aspect-ratio: 4/5)"],teacher:[Q,X,"(max-aspect-ratio: 1/1)"],window:[q,H,"(max-aspect-ratio: 1/1)"],search:[O,B,P]};function w({scene:t}){const[s,a,g]=Z[t];return n.jsxs("picture",{className:"academy-art","data-scene":t,children:[n.jsx("source",{media:g,srcSet:a}),n.jsx("img",{alt:"",draggable:!1,src:s})]})}const b=c.outside.title,z={ridge:{next:"ban",cue:"page"},ban:{next:"scope",cue:"lensFocus"},scope:{next:"lost",cue:"page"},lost:{next:"boast",cue:"page"},boast:{next:"melon",cue:"swoop"},melon:{next:"puzzle",cue:"page"}};function $({start:t,onBack:s,onFound:a,onComplete:g=s,onEnterLibrary:x,saving:f,error:j,backLabel:y="Karte"}){const[e,L]=h.useState(t),C=h.useRef(null),[r,v]=h.useState(!1),l=e==="inside"||e==="teacher"||e==="seat",M=e==="inside"||e==="outside"?e:"window",R=p("back",e==="seat"?g:s);T(e==="puzzle"?"black":l?"map":"winter"),h.useLayoutEffect(()=>{const o=C.current.getAnimations({subtree:!0}).filter(m=>m.playState==="running"&&m.effect?.getTiming().iterations!==1/0);if(v(!o.length),!o.length)return;let u=!0;return Promise.allSettled(o.map(m=>m.finished)).then(()=>{u&&v(!0)}),()=>{u=!1}},[e]);function d(o,u="page"){return p(u,()=>L(o))}return n.jsxs("section",{className:"academy","data-stage":e,ref:C,"aria-label":b,children:[n.jsx(F,{back:!0,className:"academy-back",disabled:f||e==="seat"&&!r,onClick:R,children:y}),e==="puzzle"?n.jsx("div",{inert:!r,children:n.jsx(E,{onFound:a,onContinue:d("outside")})}):e==="outside"||l?n.jsxs(n.Fragment,{children:[n.jsx(w,{scene:M},M),e==="inside"||e==="teacher"?n.jsx(S,{title:b,name:"",saving:!r,silentExit:!0,lines:c[e],continueLabel:"Weiter",onContinue:d(e==="inside"?"teacher":"seat")},e+"-dialogue"):n.jsxs("div",{className:"academy-invite",inert:!r||f,children:[n.jsx("h1",{children:c[e].title}),n.jsx("p",{children:c[e].text}),l&&j&&n.jsx("p",{role:"alert",children:j}),l?n.jsxs("button",{className:"academy-button gold",onClick:R,children:["Zur ",y]}):n.jsx("button",{className:"academy-button gold",onClick:x?p("enter",x):d("inside","enter"),children:"Eintreten"})]},e+"-invite")]}):n.jsxs(n.Fragment,{children:[n.jsx(w,{scene:"ridge"}),e==="scope"?n.jsx("div",{className:"academy-scope","aria-hidden":"true",children:n.jsx("div",{children:n.jsx("img",{src:U,alt:"",draggable:!1})})}):n.jsx("img",{className:"academy-watcher",src:e==="ridge"||e==="ban"?V:J,alt:""}),e==="melon"&&n.jsxs(n.Fragment,{children:[n.jsx("div",{className:"academy-melon",children:n.jsx("img",{src:Y,alt:""})}),n.jsx("div",{className:"academy-blackout","aria-hidden":"true"})]}),n.jsx(S,{title:b,name:"",saving:!r,silentExit:!0,lines:c[e],continueLabel:e==="melon"?"Rätsel starten":"Weiter",onContinue:p(z[e].cue,()=>L(z[e].next))},e),e!=="melon"&&n.jsx("button",{className:"academy-button academy-skip",disabled:!r,onClick:d("puzzle"),children:"Überspringen"})]})]})}const se=Object.freeze(Object.defineProperty({__proto__:null,Academy:$,Painting:w},Symbol.toStringTag,{value:"Module"}));export{$ as A,w as P,se as a,U as b,V as c};
