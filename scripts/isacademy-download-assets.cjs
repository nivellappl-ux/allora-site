const fs=require('fs'),path=require('path');const R=process.argv[2];const D=R+'/docs/research/isacademy';
const css=fs.readFileSync(D+'/src/isa-devstage.webflow.shared.d18479f15.css','utf8');
let urls=fs.readFileSync(D+'/asset-urls.txt','utf8').split('\n').filter(Boolean);
for(const m of css.matchAll(/url\("?(https:[^")]+)"?\)/g))urls.push(m[1]);
urls=[...new Set(urls)];const out=R+'/public/sites/isacademy';fs.mkdirSync(out,{recursive:true});
const map={};const used=new Set();
function name(u){let b=decodeURIComponent(u.split('?')[0].split('/').pop()).replace(/[^\w.\-]+/g,'-').replace(/-+/g,'-');
 if(b.length>90){const e=path.extname(b);b=b.slice(0,80)+e}
 let n=b,i=1;while(used.has(n.toLowerCase())){n=b.replace(/(\.[^.]*)$/,'-'+(i++)+'$1')}used.add(n.toLowerCase());return n}
(async()=>{const fails=[];const q=[...urls];
 await Promise.all(Array.from({length:10},async()=>{while(q.length){const u=q.shift();try{const r=await fetch(u);if(!r.ok)throw r.status;const buf=Buffer.from(await r.arrayBuffer());let n=name(u);
  const ct=r.headers.get('content-type')||'';const real=ct.includes('avif')?'.avif':ct.includes('webp')?'.webp':ct.includes('png')?'.png':ct.includes('jpeg')?'.jpg':ct.includes('svg')?'.svg':null;
  if(real&&!n.toLowerCase().endsWith(real)&&!(real=='.jpg'&&/\.jpe?g$/i.test(n)))n=n.replace(/\.[^.]*$/,'')+real;
  fs.writeFileSync(out+'/'+n,buf);map[u]='/sites/isacademy/'+n}catch(e){fails.push([u,String(e)])}}}));
 fs.writeFileSync(D+'/asset-map.json',JSON.stringify(map,null,1));console.log('ok',Object.keys(map).length,'fail',fails)})();
