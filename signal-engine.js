(function(root){
function value(p,t){return p.D+p.A*Math.sin(2*Math.PI*(t-p.C)/p.T)}
function scenario(seed){let i=(seed>>>0)%24;return {A:2+i%4,T:4+2*(i%4),C:Math.floor(i/4)%3,D:i%3-1}}
function error(a,b){let sum=0;for(let i=0;i<=240;i++){let t=i/10;sum+=(value(a,t)-value(b,t))**2}return Math.sqrt(sum/241)}
function tide(seed){let i=(seed>>>0)%12;return {mean:4+i%3,amp:2+i%2,period:12,peak:i%4,minimum:5+i%3}}
function height(s,t){return s.mean+s.amp*Math.cos(2*Math.PI*(t-s.peak)/s.period)}
function windows(s){return Array.from({length:25},(_,i)=>i).filter(t=>height(s,t)+1e-9>=s.minimum)}
function trig(f,t){let s=Math.sin(t),c=Math.cos(t);switch(f){case 'sin':return s;case 'cos':return c;case 'tan':return Math.abs(c)<1e-9?NaN:s/c;case 'sec':return Math.abs(c)<1e-9?NaN:1/c;case 'csc':return Math.abs(s)<1e-9?NaN:1/s;case 'cot':return Math.abs(s)<1e-9?NaN:c/s;default:return NaN}}
const api={value,scenario,error,tide,height,windows,trig};if(typeof module!=='undefined')module.exports=api;else root.SignalEngine=api
})(typeof globalThis==='undefined'?this:globalThis);