// encodeur GTFS-RT minimal pour les tests
const vi=n=>{let b=BigInt.asUintN(64,BigInt(n)),o=[];do{let c=Number(b&127n);b>>=7n;o.push(b?c|128:c)}while(b);return o};
const f=(k,x)=>typeof x==='string'?f(k,[...new TextEncoder().encode(x)]):Array.isArray(x)?[...vi(k<<3|2),...vi(x.length),...x]:[...vi(k<<3),...vi(x)];
export const trip=(id,date,stops,sr=0,route='R')=>f(2,[...f(1,id),...f(3,[...f(1,[...f(1,id),...f(3,date),...f(4,sr),...f(5,route)]),...stops.flatMap(s=>f(2,[...(s.arr?f(2,[...f(1,s.dArr||0),...f(2,Math.floor(s.arr/1000))]):[]),...(s.dep?f(3,[...f(1,s.dDep||0),...f(2,Math.floor(s.dep/1000))]):[]),...f(4,'StopPoint:OCETrain TER-'+s.uic),...f(5,s.skip?1:0)]))])]);
export const feed=t=>Uint8Array.from([...f(1,[...f(1,'2.0')]),...t.flat()]);
export const alert=(tripId,cause,effect,txt)=>f(2,[...f(1,'a'),...f(5,[...f(5,f(4,f(1,tripId))),...f(6,cause),...f(7,effect),...f(10,f(1,[...f(1,txt),...f(2,'fr')]))])]);
