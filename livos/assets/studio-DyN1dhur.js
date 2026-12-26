import{r as m,a as g,D as u,b as x,bi as w}from"./index-Dmz9ei6q.js";const v=t=>["starting","connecting","live","reconnecting"].includes(t.state),r=x({ready:!1,now:"",sample:!1,remoteOn:!1,limits:{dropped:1,cpu:80,disk:20},rooms:[]});let[f,a]=[0,!1];const n=new Map,G=(t,e)=>(n.get(t)??[]).map(o=>o[e]);async function l(){if(!(a||document.hidden||!g("studio","view"))){a=!0;try{const t=await u("GET","/studio");for(const e of t.rooms)n.set(e.id,[...n.get(e.id)??[],e].slice(-60));r.set({ready:!0,...t})}catch(t){r.set({...r.get(),ready:!0,error:t})}a=!1}}let d=0;function M(){return m.useEffect(()=>(f++||(l(),d=window.setInterval(l,2e3)),()=>{--f||clearInterval(d)}),[]),r.use()}async function b(t,e,o={}){await w(`/studio/${t}/do`,{do:e,...o}),await l()}const I=t=>t?.shot&&t.state==="on"?y(t):void 0,E=t=>{if(t==null)return"—";const e=Math.max(0,Math.round(t)),o=s=>String(s).padStart(2,"0");return(e>=3600?Math.floor(e/3600)+":":"")+o(Math.floor(e/60)%60)+":"+o(e%60)};function y(t){const e=Math.max(0,["room-1","room-2","room-3","room-4"].indexOf(t.id)),s=["#c25c72","#83558f","#277e80","#b85a39"][e],p=t.scene==="Macro"?1.75:t.scene==="Product"?1.23:1,c=e%2?"IRIS":"LUNA",h=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520" width="360" height="520">
 <defs>
 <linearGradient id="b" x2="0.2" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="${s}"/></linearGradient>
 <linearGradient id="c"><stop stop-color="${s}"/><stop offset="0.32" stop-color="white" stop-opacity=".45"/><stop offset=".9" stop-color="${s}"/><stop offset="1" stop-color="#42182f"/></linearGradient>
 <linearGradient id="d"><stop stop-color="#555"/><stop offset=".38" stop-color="white"/><stop offset=".8" stop-color="#aaa"/><stop offset="1" stop-color="#444"/></linearGradient>
 </defs>
 <rect width="360" height="520" fill="url(#b)"/><circle cx="278" cy="270" r="157" fill="white" opacity=".34"/>
 <g fill="${s}" text-anchor="middle" font-family="sans-serif">
 <text x="180" y="85" font-size="38" letter-spacing="12">${c}</text>
 <text x="180" y="115" font-size="13" letter-spacing="3">THE GLOW EDIT</text>
 </g>
 <g transform="translate(180 315) scale(${p})">
 <rect x="-135" y="72" width="270" height="160" fill="#eee7e6"/>
 <ellipse cy="72" rx="135" ry="28" fill="#fff8f4"/><ellipse cy="72" rx="71" ry="13" fill="${s}" opacity=".3"/>
 ${[-1,0,1].map(i=>`<g transform="translate(${i*54} ${i?0:12}) scale(1 ${i?.82:1.09})"><rect x="-21" y="-103" rx="3" width="42" height="63" fill="url(#d)"/><rect x="-21" y="-39" rx="5" width="42" height="102" fill="url(#c)"/><text x="-10" y="53" fill="white" transform="rotate(-90 -10 53)" font-family="sans-serif" font-size="12" letter-spacing="4">${c}</text></g>`).join("")}
 </g><text x="180" y="482" font-family="sans-serif" text-anchor="middle" fill="#26232b" font-size="13" letter-spacing="2">DEMO · STUDIO 0${e+1}</text></svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h)}export{I as a,v as b,G as c,E as s,b as t,M as u};
