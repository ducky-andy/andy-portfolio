(()=>{
const $=id=>document.getElementById(id);
const fields=['doc','num','cur','date','due','terms','po','from','to','ship','disc','tax','shipfee','paid','conditions','notes'];
const blank=()=>({desc:'',qty:1,price:''});
const fresh=()=>({doc:'INVOICE',num:'001',cur:'USD',terms:'',po:'',ship:'',disc:'',shipfee:'',paid:'',conditions:'',logo:'',date:'',due:'',from:'',to:'',tax:'',notes:'',items:[blank()]});
let s=fresh();
try{const v=JSON.parse(localStorage.getItem('invoice'));if(v&&v.items)s={...s,...v}}catch(e){}
if(!/^[A-Z]{3}$/.test(s.cur))s.cur='USD';
const save=()=>{try{localStorage.setItem('invoice',JSON.stringify(s))}catch(e){}};
const money=n=>new Intl.NumberFormat(undefined,{style:'currency',currency:s.cur}).format(n);
const cents=n=>Math.round((n+Number.EPSILON)*100)/100;
const line=i=>cents((+i.qty||0)*(+i.price||0));
function calc(){
  const sub=s.items.reduce((a,i)=>a+line(i),0),disc=cents(sub*(+s.disc||0)/100),tax=cents(s.taxflat?+s.tax||0:(sub-disc)*(+s.tax||0)/100),total=sub-disc+tax+(+s.shipfee||0);
  return {sub,disc,tax,total,bal:total-(+s.paid||0)};
}
function totals(){
  const c=calc();
  const sym=new Intl.NumberFormat(undefined,{style:'currency',currency:s.cur}).formatToParts(0).find(p=>p.type==='currency').value;
  document.querySelector('.sheet').style.setProperty('--sym',JSON.stringify(sym));
  $('taxpre').classList.toggle('cash',!!s.taxflat);
  $('sub').textContent=money(c.sub);$('taxv').textContent=money(c.tax);$('total').textContent=money(c.total);$('bal').textContent=money(c.bal);
  document.querySelectorAll('.amt b').forEach((e,n)=>e.textContent=money(line(s.items[n])));
  save();
}
function draw(){
  $('items').replaceChildren(...s.items.map((it,n)=>{
    const d=document.createElement('div');d.className='item';
    d.innerHTML='<label class="desc">Description<input data-k="desc" placeholder="Description of item/service..."></label><label>Quantity<input data-k="qty" type="number" step="any" inputmode="decimal"></label><label>Rate<span class="pre"><input data-k="price" type="number" step="any" inputmode="decimal" placeholder="0"></span></label><div class="amt"><b></b><button type="button" class="x" aria-label="Remove item">✕</button></div>';
    d.querySelectorAll('input').forEach(el=>{el.value=it[el.dataset.k];el.oninput=()=>{it[el.dataset.k]=el.value;totals()}});
    d.querySelector('button').onclick=()=>{s.items.splice(n,1);if(!s.items.length)s.items=[blank()];draw()};
    return d;
  }));
  totals();
}
function load(){fields.forEach(k=>$(k).value=s[k]);$('discrow').hidden=!+s.disc;$('shiprow').hidden=!+s.shipfee;showLogo();draw()}
function showLogo(){$('logoimg').hidden=!s.logo;if(s.logo)$('logoimg').src=s.logo;else $('logoimg').removeAttribute('src')}
fields.forEach(k=>$(k).oninput=()=>{s[k]=$(k).value;totals()});
$('taxmode').onclick=()=>{s.taxflat=!s.taxflat;totals()};
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{$(b.dataset.show).hidden=false});
$('add').onclick=()=>{s.items.push(blank());draw()};
const codes=Intl.supportedValuesOf?Intl.supportedValuesOf('currency'):['USD','EUR','GBP','CAD','AUD','JPY','INR','MXN'];
$('cur').replaceChildren(...codes.map(c=>new Option(c,c)));
$('logo').onchange=async e=>{
  try{const img=await createImageBitmap(e.target.files[0]),k=Math.min(1,400/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);s.logo=c.toDataURL('image/png');showLogo();save()}
  catch(x){$('msg').textContent='That image could not be read. Try a PNG or JPG.'}
};
let past=[];
try{past=JSON.parse(localStorage.getItem('invoices'))||[]}catch(e){}
const list=()=>$('hist').replaceChildren(new Option(past.length?'Choose one':'None yet',''),...past.map((v,n)=>new Option(v.num+' '+(v.to.split('\n')[0]||''),n)));
function keep(){
  past=[structuredClone(s),...past.filter(v=>v.num!==s.num)];
  try{localStorage.setItem('invoices',JSON.stringify(past));return true}catch(e){$('msg').textContent='Could not save this invoice. Browser storage is full or off.';return false}
}
$('new').onclick=()=>{
  if(!keep())return;
  const next=String(Math.max(...past.map(v=>parseInt(v.num,10)||0))+1).padStart(3,'0');
  s={...fresh(),num:next,cur:s.cur,logo:s.logo,from:s.from,tax:s.tax,taxflat:s.taxflat,notes:s.notes,conditions:s.conditions};list();load();
};
$('hist').onchange=e=>{const v=past[e.target.value];if(e.target.value===''||!v)return;keep();s={...fresh(),...structuredClone(v)};list();load()};
list();
// The PDF is drawn on canvas pages so any language or currency symbol comes out right
async function makePdf(){
  await document.fonts.ready;
  const W=1240,H=1754,M=90,pages=[];let x,y;
  const page=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;pages.push(c);x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#ff5a3c';x.fillRect(0,0,W,18);y=M};
  const text=(t,px,py,size=24,right,bold)=>{x.fillStyle='#0a0a0a';x.font=(bold?'bold ':'')+size+'px "Space Grotesk",system-ui,sans-serif';x.textAlign=right?'right':'left';x.fillText(t,px,py)};
  const wrap=(t,w)=>{x.font='24px "Space Grotesk",system-ui,sans-serif';const out=[];for(const p of String(t).split('\n')){let l='';for(const ch of p){if(x.measureText(l+ch).width>w){const i=l.lastIndexOf(' ');out.push(i>0?l.slice(0,i):l);l=i>0?l.slice(i+1):''}l+=ch}out.push(l)}return out};
  const need=h=>{if(y+h>H-M)page()};
  const block=(title,t,px,w)=>{if(!t)return;need(70);text(title,px,y,24,0,1);for(const l of wrap(t,w)){y+=32;need(0);text(l,px,y)}y+=56};
  page();
  if(s.logo){const i=new Image();i.src=s.logo;await i.decode();const k=Math.min(1,320/i.width,140/i.height);x.drawImage(i,M,y,i.width*k,i.height*k)}
  text(s.doc||'INVOICE',W-M,y+50,s.doc.length>10?36:56,1,1);
  [['Number',s.num],['Date',s.date],['Due',s.due],['Terms',s.terms],['PO',s.po]].filter(a=>a[1]).forEach((a,n)=>text(a[0]+': '+a[1],W-M,y+100+n*34,24,1));
  y+=300;block('From',s.from,M,500);
  block('Bill to',s.to,M,500);block('Ship to',s.ship,M,500);
  const head=()=>{text('Description',M,y,24,0,1);text('Qty',760,y,24,1,1);text('Price',950,y,24,1,1);text('Amount',W-M,y,24,1,1);x.fillRect(M,y+14,W-2*M,2);y+=56};
  need(120);head();
  for(const it of s.items){const ls=wrap(it.desc,540);if(y+ls.length*32>H-M){page();head()}
    text(String(it.qty),760,y,24,1);text(money(+it.price||0),950,y,24,1);text(money(line(it)),W-M,y,24,1);
    for(const l of ls){if(y>H-M){page();head()}text(l,M,y);y+=32}y+=16}
  const c=calc();need(300);y+=20;
  [['Subtotal',c.sub],['Discount',-c.disc],['Tax',c.tax],['Shipping',+s.shipfee||0],['Total',c.total],['Amount paid',+s.paid||0],['Balance due',c.bal]]
   .filter(a=>a[1]||/Subtotal|Total|Balance/.test(a[0])).forEach(a=>{const b=a[0]==='Balance due';text(a[0],760,y,b?30:24,0,b);text(money(a[1]),W-M,y,b?30:24,1,b);y+=42});
  y+=40;block('Notes and payment details',s.notes,M,W-2*M);block('Terms',s.conditions,M,W-2*M);
  const pdf=new jspdf.jsPDF({unit:'pt',format:'a4'});
  pages.forEach((p,n)=>{if(n)pdf.addPage();pdf.addImage(p.toDataURL('image/jpeg',.92),'JPEG',0,0,595.28,841.89)});
  return pdf.output('blob');
}
$('pdf').onclick=async()=>{
  $('msg').textContent='';
  try{const l=document.createElement('a');l.href=URL.createObjectURL(await makePdf());
  l.download=((s.doc||'invoice').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-'))+'-'+(s.num.replace(/[^\w-]/g,'')||'draft')+'.pdf';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),10000)}
  catch(e){$('msg').textContent='The PDF was not saved. Tap Download PDF to try again.'}
};
load();
})();
