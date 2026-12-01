const assert=require('node:assert/strict'),{calculate,lookup,tables}=require('./logic.js');
const base=(values={})=>({bg:'180',eligible:true,concentration:true,mode:'running',scale:'A',currentRate:'6',previousBg:'145',previousScale:'A',minutes:'60',first24:false,newNpo:false,forceHourly:false,...values});
assert.equal(calculate(base()).rate,6);
assert.equal(calculate(base({mode:'init',first24:true})).rate,6);
assert.equal(calculate(base({mode:'init',first24:true,bg:'150'})).rate,null);
assert.equal(calculate(base({mode:'init',first24:false})).rate,null);
assert.equal(calculate(base({mode:'or',scale:'D'})).scale,'A');
for(let [scale,next,bg,expected] of [['A','B','180',7],['B','C','180',10],['C','D','180',12],['D','D','180',12]]){let r=calculate(base({scale,bg,previousBg:'160',previousScale:scale}));assert.equal(r.scale,next);assert.equal(r.rate,expected)}
assert.equal(calculate(base({previousBg:'160',previousScale:'B'})).scale,'A');
for(let [scale,next,rate] of [['D','C',4],['C','B',2],['B','A',2],['A','A',2]]){let r=calculate(base({scale,bg:'119',previousBg:'145',previousScale:scale}));assert.equal(r.scale,next);assert.equal(r.rate,rate)}
assert.equal(calculate(base({scale:'B',bg:'120'})).scale,'B');assert.equal(calculate(base({scale:'B',bg:'150'})).scale,'B');
for(let bg of [1,29,30,49,50,59,60,69]){let r=calculate(base({bg:String(bg),hypoRoute:'iv',eligible:false}));assert.equal(r.rate,0);assert.equal(r.status,'stop');assert(r.notify);let expected=bg<30?30:bg<50?25:bg<60?20:15;assert(r.treatment[0].includes('D50 '+expected+' mL'))}
assert(calculate(base({bg:'60',hypoRoute:'po'})).monitoring.some(s=>s.includes('15 minutes')));
for(let bg of [70,80]){let r=calculate(base({bg:String(bg)}));assert.equal(r.status,'hold');assert(r.notify);assert(r.monitoring[0].includes('30 minutes'))}
for(let bg of [81,90]){let r=calculate(base({bg:String(bg)}));assert.equal(r.status,'hold');assert.equal(r.notify,false)}
assert.equal(calculate(base({bg:'91',previousBg:'130'})).status,'zero');assert.equal(calculate(base({bg:'99'})).rate,0);
assert.equal(calculate(base({bg:'100',previousBg:'145'})).rate,1);
assert.equal(calculate(base({bg:'390',previousBg:'140'})).rate,19);assert.equal(calculate(base({bg:'391'})).rate,null);
assert.equal(calculate(base({bg:'200'})).notify,false);assert.equal(calculate(base({bg:'201'})).notify,true);
assert.equal(lookup('B',112),null);assert.equal(lookup('B',111).rate,1);assert.equal(lookup('B',113).rate,2);assert.equal(lookup('A',112).rate,2);
assert.equal(calculate(base({bg:'112',scale:'C',previousBg:'145'})).rate,null); // decreases to ambiguous B
let r=calculate(base({newNpo:true,currentRate:'7.5'}));assert.equal(r.rate,3.75);assert.equal(r.scale,null);assert.equal(r.status,'reduce');
r=calculate(base({bg:'140',previousBg:'191',currentRate:'8'}));assert.equal(r.rate,4);assert(r.notify);
r=calculate(base({bg:'140',previousBg:'190',currentRate:'8'}));assert.equal(r.rate,4);assert.equal(r.status,'rate');assert(!r.notify); // exactly 50 does not trigger
assert.equal(calculate(base({bg:'140',previousBg:'191',minutes:'45'})).rate,null);
assert.equal(calculate(base({bg:'140',previousBg:'191',newNpo:true})).rate,null);
assert.equal(calculate(base({bg:'98',previousBg:'160'})).rate,null); // table zero/reduction conflict
assert.equal(calculate(base({mode:'held',holdReason:'70-90',within4:true})).scale,'A');
assert.equal(calculate(base({mode:'held',holdReason:'70-90',within4:true,bg:'150'})).status,'hold');
assert.equal(calculate(base({mode:'held',holdReason:'hypo',within4:true})).rate,null);
assert.equal(calculate(base({mode:'held',holdReason:'70-90',within4:false})).rate,null);
assert.equal(calculate(base({eligible:false})).rate,null);assert.equal(calculate(base({concentration:false})).rate,null);
assert.equal(calculate(base({currentRate:'0'})).rate,null);
for(let bg of ['391','400','500']){let r=calculate(base({bg,scale:'D',currentRate:'37',previousBg:'390',previousScale:'D'}));assert.equal(r.rate,37);assert.equal(r.mlh,37);assert.equal(r.status,'maintain');assert.equal(r.scale,'D');assert.equal(r.tableRate,null);assert(r.notify);assert(r.reasons.some(s=>s.includes('User-confirmed')))}
assert.equal(calculate(base({bg:'400',scale:'D',currentRate:'37'}),{continuation37:false}).rate,null); // legacy logs retain original decision
for(let [scale,rate] of [['A','5'],['B','24'],['C','31'],['C','37'],['D','36'],['D','38']])assert.equal(calculate(base({bg:'400',scale,currentRate:rate})).rate,null);
for(let mode of ['init','or','held'])assert.equal(calculate(base({mode,bg:'400',scale:'D',currentRate:'37',first24:true,holdReason:'70-90',within4:true})).rate,null);
assert.equal(calculate(base({bg:'387',scale:'D',currentRate:'37',previousBg:'400',previousScale:'D'})).rate,36);
assert.equal(calculate(base({bg:'400',scale:'D',currentRate:'37',previousBg:'390',previousScale:'D',newNpo:true})).rate,18.5);
assert.equal(calculate(base({bg:'400',scale:'D',currentRate:'37',previousBg:'451',previousScale:'D'})).rate,18.5);
assert.equal(calculate(base({bg:'400',scale:'D',currentRate:'37',previousBg:'451',previousScale:'D',newNpo:true})).rate,null);
assert.equal(calculate(base({bg:'400',scale:'D',currentRate:'37',previousBg:'451',previousScale:'D',minutes:'45'})).rate,null);
assert.equal(calculate(base({bg:'65',scale:'D',currentRate:'37'})).rate,0);
for(let value of ['','0','-1','150.5','HI','LO','NaN','Infinity','1e2'])assert.throws(()=>calculate(base({bg:value})));
assert.throws(()=>calculate(base({previousBg:'200',minutes:''})));assert.throws(()=>calculate(base({currentRate:'-1'})));
let lookups=0;for(let [scale,rows]of Object.entries(tables)){for(let row of rows){for(let bg of [row.min,row.max]){if(scale==='B'&&bg===112)continue;assert.equal(lookup(scale,bg).rate,row.rate);lookups++}}for(let bg=80;bg<=390;bg++){let match=lookup(scale,bg);assert.equal(match===null,scale==='B'&&bg===112)}}
for(let [scale,max]of [['A',19],['B',24],['C',31],['D',37]])assert.equal(lookup(scale,390).rate,max);
console.log('Passed: '+lookups+' table-edge checks, complete 80–390 coverage, initiation/OR, scale moves, hypoglycemia bands, D50, holds/restarts, trend exceptions, ambiguous lookups, validation.');
