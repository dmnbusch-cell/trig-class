(function(root){
const rad=a=>a*Math.PI/180, round=x=>Math.round(x*10)/10;
function rng(seed){let s=Math.imul((seed^(seed>>>16))>>>0,0x45d9f3b)>>>0;s=Math.imul((s^(s>>>16))>>>0,0x45d9f3b)>>>0;s=(s^(s>>>16))>>>0;return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}}
function problem(id,seed,level=1){const r=rng(seed),n=(a,b)=>a+Math.floor(r()*(b-a+1)),k=n(2,level+5),a=n(2,10),b=n(11,20),ang=n(20,65),triple=[[3,4,5],[5,12,13],[8,15,17]][n(0,2)], [o,d,h]=triple.map(x=>x*k);let p;
const q=(question,answer,hint,exact=false)=>({question,answer:String(answer),hint,exact});
switch(id){
case '0.1':p=q('Find the ratio '+a*k+' / '+b*k+' in equivalent fraction form.',a+'/'+b,'Cancel a common factor.',true);break;
case '0.2':{let f=[2,3,5,7][n(0,3)];p=q('Simplify √'+k*k*f+' exactly, using sqrt notation.',k+'sqrt('+f+')','Extract the perfect square '+k*k+'.',true);break}
case '0.3':p=level>1?q('A triangle has legs '+o+' and '+d+'. A similar triangle has legs '+o*2+' and '+d*2+'. Find its hypotenuse.',h*2,'Find the original hypotenuse and double it.'):q('Right triangle legs are '+o+' and '+d+'. Find the hypotenuse.',h,'Use a²+b²=c².');break;
case '0.4':p=q('Solve '+k+'x + '+a+' = '+(k*b+a)+'.',b,'Subtract '+a+', then divide by '+k+'.');break;
case '1.1':{let t=n(0,2),flip=n(0,1);p=q(['Name the side across from the right angle.','Name the '+(flip?'horizontal':'vertical')+' leg relative to the '+(flip?'upper':'lower')+' acute angle of a triangle with horizontal base and vertical right side.','Name the '+(flip?'vertical':'horizontal')+' leg relative to the '+(flip?'upper':'lower')+' acute angle of that triangle.'][t],['hypotenuse','opposite','adjacent'][t],'Identify the reference angle before naming legs.');break}
case '1.2':{let s=n(0,1);p=q('Opposite='+o+', adjacent='+d+', hypotenuse='+h+'. Find '+(s?'cosine':'sine')+' exactly.',(s?d:o)+'/'+h,'Divide the appropriate leg by the hypotenuse.',true);break}
case '1.3':p=q('Opposite='+o+', adjacent='+d+'. Find tangent exactly.',o+'/'+d,'Tangent = opposite / adjacent.',true);break;
case '1.4':p=q('A surveyor is '+b+' m from a tower on level ground. Elevation '+ang+'°. Find height above the instrument, nearest tenth.',round(b*Math.tan(rad(ang))),'Multiply distance by tan(angle); use degree mode.');break;
case '1.5':{let s=n(0,1);p=q('Hypotenuse '+b+' m, angle '+ang+'°. Find the '+(s?'adjacent':'opposite')+' leg, nearest tenth.',round(b*(s?Math.cos(rad(ang)):Math.sin(rad(ang)))),'Multiply hypotenuse by '+(s?'cosine':'sine')+'.');break}
case '1.6':p=q('Opposite='+o+', adjacent='+d+'. Find the acute angle in degrees, nearest tenth.',round(Math.atan2(o,d)*180/Math.PI),'Use inverse tangent in degree mode.');break;
case '1.7':{let s=n(0,1);p=q(s?'A 30-60-90 triangle has short leg '+k+'. Find the long leg exactly.':'A 45-45-90 triangle has leg '+k+'. Find the hypotenuse exactly.',k+'sqrt('+(s?3:2)+')','Use the special triangle side ratios.',true);break}
case '1.8':return problem(['1.2','1.3','1.4','1.5','1.6','1.7'][n(0,5)],seed+123,level);
default:throw Error('Unknown skill');}return p;}
function parse(s){s=String(s).trim().toLowerCase().replace(/\s+/g,'').replace(/√\(?(\d+)\)?/g,'sqrt($1)');if(!s)return NaN;if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return Number(s);let m=s.match(/^([+-]?\d+)\/([+-]?\d+)$/);if(m)return +m[2]?+m[1]/+m[2]:NaN;m=s.match(/^([+-]?\d*)\*?sqrt\((\d+)\)(?:\/(\d+))?$/);if(m)return (m[1]===''||m[1]==='+'?1:m[1]==='-'?-1:+m[1])*Math.sqrt(+m[2])/(m[3]===undefined?1:+m[3]);return NaN}
function check(input,p){if(!String(input).trim())return false;const a=parse(input),b=parse(p.answer);if(Number.isFinite(b)){if(!Number.isFinite(a))return false;if(p.exact&&p.answer.includes('sqrt')&&!/sqrt|√/i.test(input))return false;if(p.exact&&(p.question||'').includes('fraction form')&&!String(input).includes('/'))return false;return Math.abs(a-b)<1e-8}return String(input).trim().toLowerCase()===p.answer.toLowerCase()}
function mission(kind,seed){const r=rng(seed),n=(a,b)=>a+Math.floor(r()*(b-a+1));if(kind==='bridge'){let run=n(12,24),rise=n(8,18);return {run,rise,answer:round(Math.hypot(run,rise)),angle:round(Math.atan2(rise,run)*180/Math.PI)}}if(kind==='survey'){let height=n(15,40),run=n(12,30);return {height,run,angle:Math.atan2(height,run)*180/Math.PI,answer:height}}let run=n(20,35),rise=n(5,15);return {run,rise,answer:round(Math.atan2(rise,run)*180/Math.PI)}}
const api={problem,check,parse,mission,round};if(typeof module!=='undefined')module.exports=api;else root.TrigEngine=api;
})(typeof globalThis==='undefined'?this:globalThis);
