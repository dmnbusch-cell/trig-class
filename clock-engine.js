(function(root){
const rad=a=>a*Math.PI/180, norm=a=>((a%360)+360)%360;
function scenario(seed){let i=(seed>>>0)%12;return {start:30*i,target:30*((i+5)%12),driver:12+2*i,follower:24+4*i,radius:2+i%5,angle:[30,45,60,90,120,135,150,180,210,225,240,300][i]}}
function gear(turn,driver,follower){return -turn*driver/follower}
function point(angle,r=1){return {x:r*Math.cos(rad(angle)),y:r*Math.sin(rad(angle))}}
function gap(a,b){return Math.abs(norm(a-b+180)-180)}
function arc(r,a){return r*rad(a)}
function sector(r,a){return r*r*rad(a)/2}
const api={scenario,gear,point,gap,norm,arc,sector};if(typeof module!=='undefined')module.exports=api;else root.ClockEngine=api;
})(typeof globalThis==='undefined'?this:globalThis);