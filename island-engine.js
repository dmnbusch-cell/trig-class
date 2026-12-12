(function(root){
const rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function scenario(seed){let i=(seed>>>0)%24;return {base:60+i%6*5,A:35+i%4*5,B:45+Math.floor(i/4)%6*5,budget:225}}
function locate(s){let length=s.base*Math.sin(rad(s.B))/Math.sin(rad(180-s.A-s.B));return {x:length*Math.cos(rad(s.A)),y:length*Math.sin(rad(s.A))}}
function candidates(A,a,b){let u=b*Math.sin(rad(A))/a;if(!(A>0&&A<180&&a>0&&b>0)||u>1+1e-12)return [];let B=deg(Math.asin(Math.abs(u-1)<1e-12?1:Math.min(1,u)));return [B,180-B].filter((v,i,z)=>A+v<180-1e-9&&(i===0||Math.abs(v-z[0])>1e-9)).map(B=>({B,C:180-A-B,c:a*Math.sin(rad(180-A-B))/Math.sin(rad(A))}))}
function routeOptions(s){let t=locate(s),start={x:0,y:0},ports=[{name:'West harbor',x:-10,y:25,fee:12},{name:'East harbor',x:s.base,y:18,fee:8},{name:'Central harbor',x:s.base/2,y:12,fee:16}];return ports.map(p=>({...p,distance:dist(start,p)+dist(p,t)+dist(t,start),cost:dist(start,p)+dist(p,t)+dist(t,start)+p.fee}))}
function best(s){return routeOptions(s).filter(p=>p.cost<=s.budget).sort((a,b)=>a.cost-b.cost)[0]}
function area(a,b,C){return a*b*Math.sin(rad(C))/2}
const api={scenario,locate,candidates,routeOptions,best,area,dist};if(typeof module!=='undefined')module.exports=api;else root.IslandEngine=api;
})(typeof globalThis==='undefined'?this:globalThis);