export function chooseCard(cards, station, bag, random=Math.random, exclude=[]){
 const pool=cards.filter(c=>!c.legacyOnly&&c.category!=='とどうふけん'&&c.stationIds.includes(station)&&!exclude.includes(c.id));
 const fresh=pool.filter(c=>!bag[c.id]);const eligible=fresh.length?fresh:pool;if(!eligible.length)return null;
 const weights={1:60,2:30,3:8,4:2};const total=eligible.reduce((n,c)=>n+weights[c.rarity],0);let r=random()*total;return eligible.find(c=>(r-=weights[c.rarity])<0)||eligible.at(-1);
}
