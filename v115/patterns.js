(function(root){
'use strict';
const shapeNames={circle:'동그라미',square:'네모',triangle:'세모',star:'별',diamond:'마름모'};
const shapes=['circle','square','triangle','star','diamond'];
const obj=[
 {icon:'⚽',name:'공',answer:'circle'},{icon:'🕒',name:'시계',answer:'circle'},
 {icon:'🍊',name:'귤',answer:'circle'},{icon:'',face:'tile',name:'정사각형 타일',answer:'square'},
 {icon:'',face:'dice',name:'주사위 앞면',answer:'square'},{icon:'',face:'window',name:'정사각형 창문',answer:'square'},
 {icon:'',face:'pizza',name:'피자 조각',answer:'triangle'},{icon:'📐',name:'삼각자',answer:'triangle'},
 {icon:'',face:'sign',name:'삼각 표지판',answer:'triangle'}
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function nextType(learning){let bag=Array.isArray(learning.typeBag)?learning.typeBag.filter(t=>['count','go','pattern','match'].includes(t)):[];if(!bag.length)bag=shuffle(['count','count','count','go','go','go','pattern','pattern','match','match']);let i=bag.findIndex(t=>t!==learning.lastType);if(i<0)i=0;let type=bag.splice(i,1)[0];learning.typeBag=bag;learning.lastType=type;return type}
function makeMark(shape,filled=false,size='large'){return {shape,filled,size}}
const key=s=>s.shape+'|'+s.filled+'|'+s.size;
function pattern(stage){
 let palette=shuffle(stage<3?shapes.slice(0,3):shapes),base=palette[0],vars;
 let variants=stage<3?['shape']:stage<5?['shape','shape','fill','size']:['shape','fill','size','mixed'];
 let kind=pick(variants);
 if(kind==='fill')vars=[makeMark(base),makeMark(base,true)];
 else if(kind==='size')vars=[makeMark(base),makeMark(base,false,'small')];
 else if(kind==='mixed')vars=[makeMark(palette[0],true),makeMark(palette[1],false),makeMark(palette[2],true,'small')];
 else vars=palette.slice(0,3).map(s=>makeMark(s));
 let rule=stage<3?[0,1]:pick(stage<5?[[0,1],[0,0,1],[0,1,1],[0,1,2]]:[[0,1],[0,0,1],[0,1,1],[0,0,1,1],[0,1,2],[0,1,2,1]]);
 if(vars.length<3&&rule.includes(2))rule=[0,1];
 let len=Math.max(6,rule.length*2), shift=Math.floor(Math.random()*rule.length);
 let at=i=>vars[rule[(i+shift)%rule.length]];
 let shown=Array.from({length:len},(_,i)=>at(i)),blankCount=stage>=4&&Math.random()<.5?2:1,answers=Array.from({length:blankCount},(_,i)=>at(len+i));let unique=new Map(vars.map(v=>[key(v),v]));
 if(unique.size<3){let extra=kind==='size'?makeMark(palette[1],false,'small'):makeMark(palette[1],kind==='fill');unique.set(key(extra),extra)}
 return {kind:'pattern',shown,answers,choices:shuffle([...unique.values()]),filled:[],rule,shift};
}
function match(stage){let options=stage>=3?obj:obj.slice(0,8);let item=pick(options);return{kind:'match',item,choices:shuffle(['circle','square','triangle']).map(s=>makeMark(s))}}
function label(m){return (m.size==='small'?'작은 ':'큰 ')+(m.filled?'색칠된 ':'빈 ')+shapeNames[m.shape]}
function draw(m){return '<span class="shape-mark '+m.shape+(m.filled?' filled':'')+(m.size==='small'?' small':'')+'" aria-hidden="true"><i></i></span>'}
root.PatternGame={nextType,pattern,match,key,label,draw};
})(typeof window==='undefined'?globalThis:window);
