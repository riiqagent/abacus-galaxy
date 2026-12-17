(function(w){
 const N=5,A=N*N,seq=Array.from({length:A},(_,i)=>i),adj=seq.map(p=>[p-N,p+N,p%N?p-1:-1,p%N<N-1?p+1:-1].filter(q=>q>=0&&q<A));
 function group(b,p){let s=b[p],stones=[p],libs=new Set;for(let i=0;i<stones.length;i++)for(let q of adj[stones[i]]){if(!b[q])libs.add(q);else if(b[q]===s&&!stones.includes(q))stones.push(q)}return{stones,libs:[...libs]}}
 function play(b,p,c,ko){if(p<0)return b.slice();if(b[p])return null;let a=b.slice();a[p]=c;for(let q of adj[p])if(a[q]===3-c){let g=group(a,q);if(!g.libs.length)g.stones.forEach(i=>a[i]=0)}if(!group(a,p).libs.length||ko&&a.join('')===ko.join(''))return null;return a}
 function capture(b,t,ko){if(b[t]!==2)return -1;let g=group(b,t);if(g.libs.length!==1)return -1;let p=g.libs[0],a=play(b,p,1,ko);return a&&a[t]!==2?p:-1}
 function solve(b,t,p,depth){let a=play(b,p,1);if(!a)return null;if(a[t]!==2)return {done:true};if(depth<2)return null;let worst=null;for(let q of [-1,...seq]){let z=play(a,q,2,b);if(!z)continue;let r=capture(z,t,a);if(r<0)return null;let score=10*group(z,t).stones.length+(q>=0&&group(a,t).libs.includes(q)?5:0)+(q<0?-10:0);if(!worst||score>worst.score)worst={reply:q,answer:r,score}}return worst}
 w.GoEngine={N,seq,adj,group,play,capture,solve};
})(typeof window==='undefined'?globalThis:window);
