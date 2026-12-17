const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('cat-world.js','utf8'),meal=src.slice(src.indexOf('function mealPose('),src.indexOf('function adoption('));
let actions=[],img={},pop={},balance=100,timer=null,cat={id:'cheese',name:'치즈',color:'orange'},b={classList:{add:(...a)=>actions.push(a)},appendChild:n=>actions.push(n.textContent),querySelector:s=>s==='.cw-cat img'?img:null};
const ctx={busy:false,legacy:{food:0,snack:0},mode:'juwon',pets:{},screen:'room',mealTimeout:0,chosen:()=>cat,money:d=>{if(balance+d<0)return false;balance+=d;return true},say:s=>actions.push(s),saveCare:()=>{},updateWallet:()=>{},root:{querySelector:()=>b},document:{createElement:()=>pop},window:{CatAudio:{play:(...a)=>actions.push(a)}},careDone:()=>({completed:false}),room:()=>{},setTimeout:(fn,n)=>{timer=fn;assert.equal(n,3200)},Date};
vm.createContext(ctx);vm.runInContext(meal,ctx);
ctx.feed('food');assert.equal(balance,70);assert.equal(img.src,'art/storybook/meals/orange-food.webp');assert.deepEqual(actions.find(a=>Array.isArray(a)&&a[0]==='eat'),['eat','cheese','food']);ctx.feed('snack');assert.equal(balance,70);timer();assert(!ctx.busy);
ctx.feed('snack');assert.equal(balance,20);assert.equal(img.src,'art/storybook/meals/orange-snack.webp');timer();ctx.feed('snack');assert.equal(balance,20);assert(actions.at(-1).includes('부족'));
for(const color of ['cream','orange','black','brown','gray'])for(const kind of ['food','snack'])assert(fs.existsSync(ctx.mealPose(color,kind)));
console.log('PASS: food/snack poses, meal-specific audio, full 3.2s animation, repeat-press guard, insufficient-coin guard.');
