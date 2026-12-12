(function(root){
const rad=a=>a*Math.PI/180, deg=a=>a*180/Math.PI, tenth=x=>Math.round(x*10)/10;
function expedition(seed){let n=(seed>>>0)%9;return {run:18+n,rise:6+n%5,stock:[15,20,25,30,35],maxAngle:30,eye:1.5,tower:24+n,stations:[16+n,28+n,40+n]}}
function bridge(s,angle,length){const x=length*Math.cos(rad(angle)),y=length*Math.sin(rad(angle));return {x,y,error:Math.hypot(x-s.run,y-s.rise),ok:Math.hypot(x-s.run,y-s.rise)<=.35}}
function station(s,i){const d=s.stations[i];return {distance:d,angle:tenth(deg(Math.atan2(s.tower-s.eye,d)))}}
function ramp(s,run){return {angle:deg(Math.atan2(s.rise,run)),length:Math.hypot(run,s.rise),ok:run>0&&deg(Math.atan2(s.rise,run))<=s.maxAngle&&run<=35}}
function report(rows){const groups={};for(const r of rows){const g=groups[r.skill]||(groups[r.skill]={correct:0,total:0});g.total++;if(r.ok)g.correct++}return {correct:rows.filter(r=>r.ok).length,total:rows.length,groups}}
const api={expedition,bridge,station,ramp,report,tenth,deg};if(typeof module!=='undefined')module.exports=api;else root.Expedition=api;
})(typeof globalThis==='undefined'?this:globalThis);