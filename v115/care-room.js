(function(w){
'use strict';
const KEY='cat-world-preview-juwon-room-v1';
const items=[
 {id:'scratch',name:'스크래처',price:60,action:'스크래처를 긁어요!',detail:'발톱을 긁을 곳이 생겼어!',task:'play'},
 {id:'tower',name:'캣타워',price:120,action:'캣타워에 올라가요!',detail:'높은 곳에서 구경하니 즐거워!',task:'play'},
 {id:'cushion',name:'쿠션',price:50,action:'쿠션에서 쉬어요!',detail:'푹신한 자리에서 편히 쉴 수 있어!',task:'rest'},
 {id:'toy',name:'장난감',price:40,action:'장난감으로 놀아요!',detail:'장난감이 있어서 신나게 놀았어!',task:'play'}
];
const tasks=[{id:'feed',name:'밥 주기',icon:'🥣',detail:'맛있는 밥을 먹었어!'}, {id:'play',name:'놀아주기',icon:'⚽',detail:'함께 놀아서 즐거웠어!'}, {id:'rest',name:'쉬게 해 주기',icon:'💤',detail:'편히 쉴 수 있었어!'}];
const day=()=>new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Seoul'}).format(new Date());
function read(){try{const s=JSON.parse(localStorage.getItem(KEY))||{};return {owned:Array.isArray(s.owned)?s.owned.filter(id=>items.some(x=>x.id===id)):[],days:s.days&&typeof s.days==='object'&&!Array.isArray(s.days)?s.days:{}}}catch{return {owned:[],days:{}}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}}
function status(date=day()){const s=read(),done=(Array.isArray(s.days[date])?s.days[date]:[]).filter(id=>tasks.some(x=>x.id===id));const prev=Object.keys(s.days).filter(k=>k<date).sort().at(-1);return {owned:[...new Set(s.owned)],done:[...new Set(done)],previous:prev?{date:prev,count:new Set(s.days[prev]||[]).size}:null,date}}
function buy(id,pay){let s=read(),item=items.find(x=>x.id===id);if(!item)return {ok:false,reason:'unknown'};if(s.owned.includes(id))return {ok:false,reason:'owned'};if(!pay(item.price))return {ok:false,reason:'coins'};s.owned.push(id);save(s);return {ok:true,item}}
function mark(id,date=day()){const task=tasks.find(t=>t.id===id);if(!task)return null;let s=read(),old=status(date).done,fresh=!old.includes(id);if(fresh){s.days[date]=[...old,id];const dates=Object.keys(s.days).sort();dates.slice(0,Math.max(0,dates.length-60)).forEach(k=>delete s.days[k]);save(s)}const done=status(date).done,completed=fresh&&done.length===3;return {fresh,completed,done,message:completed?'오늘 돌보기 세 가지 모두 끝냈네! 고마워 주원아! 주원이 최고!':task.detail+' 고마워 주원아!'}}
w.JuwonCare={items,tasks,status,buy,mark};
})(window);
