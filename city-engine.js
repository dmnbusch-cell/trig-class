(function(root){
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI,round=x=>Math.round(x*10)/10;
function scenario(seed){let i=(seed>>>0)%17;return {east:60+i*3,north:45+i*2,height:25+i,eye:1.5,baseline:20+i%5,near:15+i%7,roadRise:4+i%4,maxGrade:12,roads:[35,50,65,80]}}
function bearing(e,n){return (deg(Math.atan2(e,n))+360)%360}
function project(distance,b){return {east:distance*Math.sin(rad(b)),north:distance*Math.cos(rad(b))}}
function readings(s){let h=s.height-s.eye;return {near:round(deg(Math.atan2(h,s.near))),far:round(deg(Math.atan2(h,s.near+s.baseline)))}}
function solveHeight(base,a,b,eye){let t=Math.tan(rad(a)),u=Math.tan(rad(b));if(!(base>0&&a>b&&b>0&&a<90))return NaN;return eye+base*u*t/(t-u)}
function grade(rise,run){return 100*rise/run}
function route(s){return s.roads.find(r=>grade(s.roadRise,r)<=s.maxGrade)}
const api={scenario,bearing,project,readings,solveHeight,grade,route,round};if(typeof module!=='undefined')module.exports=api;else root.CityEngine=api;
})(typeof globalThis==='undefined'?this:globalThis);