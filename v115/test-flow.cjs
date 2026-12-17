const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const els=new Map(),db=new Map(),no=()=>{};
function elm(){return {hidden:false,value:'1',selectedIndex:1,textContent:'',innerHTML:'',children:[],classList:{toggle:no,add:no,remove:no},style:{setProperty:no},setAttribute:no,appendChild(e){this.children.push(e)},replaceChildren(){this.children=[]},blur:no,getContext:()=>({setTransform:no}),getBoundingClientRect:()=>({width:220,height:330})}}
const document={getElementById(id){if(!els.has(id))els.set(id,elm());return els.get(id)},createElement:elm,addEventListener:no,querySelectorAll:()=>[]};
const ctx={window:{confirm:()=>true},document,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)},ResizeObserver:class{observe(){}},requestAnimationFrame:no,devicePixelRatio:1,clearTimeout:no,setTimeout:no,clearInterval:no,setInterval:no,Math,Date,console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname+'/cat-world.js','utf8'),ctx);
const src=fs.readFileSync(__dirname+'/galaxy.js','utf8').replace('reset();requestAnimationFrame(draw)})();','reset();requestAnimationFrame(draw);window.test={selectPlayer,start,finish,reset,tryStageClear,clear(){progress=stageGoal();finalDefeated=true;shots=[];entry="";wrong=false;goAdvanceAt=0;return tryStageClear()},state:()=>({stage,coins,rescued,paused,running}),goHome}})();');
vm.runInContext(src,ctx);let t=ctx.window.test;const $=document.getElementById.bind(document);
$('game').hidden=true;t.selectPlayer('dowon');assert.equal(t.state().stage,1);t.start();assert.equal(t.clear(),true);assert.equal(t.state().stage,2);assert.equal(t.state().coins,300);assert.equal(t.state().rescued,1);assert.equal(t.state().paused,true);
t.finish();assert.equal($('stagePick').value,'2');$('stagePick').value='1';$('stagePick').onchange();t.start();assert.equal(t.state().stage,1);assert(t.clear());assert.equal(t.state().coins,600);assert.equal(t.state().rescued,1);assert($('rescueText').textContent.includes('코인만 획득'));
$('continueRescue').onclick();assert(t.clear());assert.equal(t.state().stage,3);assert.equal(t.state().rescued,2);assert.equal(t.state().coins,900);
t.goHome();t.selectPlayer('dowon');assert.equal(t.state().stage,3);assert.equal($('stagePick').value,'3');console.log('PASS: game clear / same stage coin-only / next stage rescue / re-entry checkpoint');
