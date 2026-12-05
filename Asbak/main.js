const products=[
{n:"پاک نشده کامل",d:"ماهی کامل با پوست و استخوان",e:"آماده ارسال تا ۱ روز کاری",p:1275000,q:0},
{n:"پاک شده بدون استخوان",d:"پاک‌شده و آماده طبخ؛ بدون تیغ اصلی",e:"آماده ارسال تا ۲ روز کاری",p:1820000,q:0},
{n:"مزه دار شده با ادویه",d:"مرینیت با ادویه و سبزی معطر",e:"آماده ارسال تا ۲ روز کاری",p:2550000,q:0},
{n:"شکم پر ضیافتی",d:"با سبزی معطر و چاشنی مخصوص",e:"آماده ارسال تا ۳ روز کاری",p:2833000,q:0},
{n:"فیله شده",d:"فیله بدون پوست و استخوان؛ آماده پخت",e:"آماده ارسال تا ۲ روز کاری",p:3200000,q:0}];
const MAX=20,$=s=>document.querySelector(s);
const fa=n=>Number(n).toLocaleString("fa-IR");
const rows=$("#rows");
rows.innerHTML=products.map((m,i)=>`
<div class="row" data-i="${i}">
 <div class="model"><img src="placeholder.svg" alt="${m.n}"><div><h3>${m.n}</h3><p>${m.d}</p><span class="eta">${m.e}</span></div></div>
 <div class="pcell"><span class="lbl">قیمت هر بسته</span><span class="price">${fa(m.p)}</span></div>
 <div class="qcell"><span class="lbl">تعداد بسته</span>
  <div class="qty"><button data-a="1" aria-label="افزایش">+</button><output>0</output><button data-a="-1" aria-label="کاهش">−</button></div></div>
</div>`).join("");
function render(){
 let total=0,packs=0,models=0,list="";
 products.forEach((m,i)=>{
  const r=rows.children[i],q=r.querySelector(".qty");
  r.querySelector("output").textContent=fa(m.q);
  q.classList.toggle("zero",!m.q);
  q.querySelector('[data-a="-1"]').disabled=!m.q;
  q.querySelector('[data-a="1"]').disabled=m.q>=MAX;
  if(m.q){total+=m.q*m.p;packs+=m.q;models++;list+=`<li><span>${m.n}</span><em>${fa(m.q)} بسته</em></li>`}
 });
 $("#summary").hidden=!packs;$("#hint").hidden=!!packs;$("#mbar").classList.toggle("empty",!packs);$("#selCount").classList.toggle("empty",!models);
 $("#selCount").textContent=`${fa(models)} مدل انتخاب شده`;
 $("#sumTitle").textContent=`انتخاب شما: ${fa(models)} مدل، ${fa(packs)} بسته`;
 $("#sumList").innerHTML=list||'<li><span class="muted">هنوز مدلی انتخاب نشده است.</span></li>';
 $("#total").textContent=`${fa(total)} تومان`;$("#totalM").textContent=`${fa(total)} تومان`;
 const t=packs?`افزودن ${fa(packs)} بسته به سبد خرید`:"افزودن به سبد خرید";
 ["#addBtn","#addBtnM"].forEach(s=>{$(s).textContent=t;$(s).disabled=!packs});
}
rows.addEventListener("click",e=>{
 const b=e.target.closest("button[data-a]");if(!b)return;
 const m=products[b.closest(".row").dataset.i];
 m.q=Math.min(MAX,Math.max(0,m.q+Number(b.dataset.a)));render();
});
function add(){
 const items=products.filter(m=>m.q).map(m=>({name:m.n,qty:m.q,price:m.p}));
 console.log("cart",items); // اتصال به API سبد خرید
 const t=$("#toast");t.textContent="به سبد خرید اضافه شد ✓";t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);
}
$("#addBtn").onclick=add;$("#addBtnM").onclick=add;
render();
