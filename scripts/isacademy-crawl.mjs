import fs from 'node:fs'; import path from 'node:path';
const out = process.argv[2]; const base='https://www.isacademy.com.ua';
fs.mkdirSync(out,{recursive:true});
const seen=new Set(['/']); const q=['/']; const pages=[];
while(q.length && pages.length<400){
  const batch=q.splice(0,8);
  await Promise.all(batch.map(async p=>{
    try{
      const r=await fetch(base+p,{headers:{'user-agent':'Mozilla/5.0'}});
      const t=await r.text(); if(!r.ok) {pages.push({p,status:r.status});return;}
      const file=(p==='/'?'index':p.slice(1).replace(/\//g,'__'))+'.html';
      fs.writeFileSync(path.join(out,file),t); pages.push({p,status:r.status,file,title:(t.match(/<title>([^<]*)/)||[])[1]});
      for(const m of t.matchAll(/href="([^"#?]*)/g)){
        let h=m[1]; if(h.startsWith(base)) h=h.slice(base.length); if(h.startsWith('https://isacademy.com.ua')) h=h.slice(24);
        if(!h.startsWith('/')||h.startsWith('//')) continue; h=h.replace(/\/$/,'')||'/';
        if(/\.(css|js|png|jpg|svg|webp|ico|pdf)$/i.test(h)) continue;
        if(!seen.has(h)){seen.add(h);q.push(h);}
      }
    }catch(e){pages.push({p,err:String(e)})}
  }));
}
fs.writeFileSync(path.join(out,'..','pages.json'),JSON.stringify(pages.sort((a,b)=>a.p.localeCompare(b.p)),null,1));
console.log(pages.length);
