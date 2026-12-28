export const CATS=['1','2','3','4','5','6','k3','k4','fh','ss','ls','yz','ch'];
const sum=a=>a.reduce((x,y)=>x+y,0);
const counts=d=>[1,2,3,4,5,6].map(n=>d.filter(x=>x===n).length);
export function base(d,c,joker=false){
  const n=counts(d),max=Math.max(...n),run=k=>n.map(x=>x?1:0).join('').includes('1'.repeat(k));
  if(+c) return n[c-1]*c;
  return {k3:max>=3?sum(d):0,k4:max>=4?sum(d):0,
    fh:joker||(n.includes(3)&&n.includes(2))?25:0,
    ss:joker||run(4)?30:0,ls:joker||run(5)?40:0,yz:max===5?50:0,ch:sum(d)}[c];
}
/** Toegestane categorieën met punten, volgens de officiële (verplichte) jokerregel. */
export function options(d,card){
  let open=CATS.filter(c=>!(c in card)),joker=false;
  if(new Set(d).size===1&&'yz' in card){
    joker=true;
    const up=String(d[0]),lower=open.filter(c=>!+c);
    if(open.includes(up)) open=[up]; else if(lower.length) open=lower;
  }
  return Object.fromEntries(open.map(c=>[c,base(d,c,joker)]));
}
export const bonusYahtzee=(d,card)=>new Set(d).size===1&&card.yz>=50;
export function totals(card,extra=0){
  const up=sum(CATS.slice(0,6).map(c=>card[c]||0)),bonus=up>=63?35:0;
  return {up,bonus,extra,total:sum(Object.values(card))+bonus+extra};
}

/** Bot: welke stenen vasthouden. */
export function botHold(d,card){
  const n=counts(d),max=Math.max(...n),uniq=[...new Set(d)].sort();
  if(max<3&&(!('ss' in card)||!('ls' in card))){
    let best=[],run=[];
    for(const x of uniq){run=run.at(-1)===x-1?[...run,x]:[x];if(run.length>best.length)best=run;}
    if(best.length>=3) return d.map((x,i)=>best.includes(x)&&d.indexOf(x)===i);
  }
  const keep=n.lastIndexOf(max)+1;
  return d.map(x=>x===keep);
}
/** Bot: beste vak, vergeleken met wat dat vak gemiddeld waard is. */
export function botPick(d,card){
  const par={1:3,2:6,3:9,4:12,5:15,6:18,k3:22,k4:17,fh:18,ss:22,ls:20,yz:12,ch:23};
  return Object.entries(options(d,card)).sort((a,b)=>(b[1]-par[b[0]])-(a[1]-par[a[0]]))[0];
}
