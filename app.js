const $=s=>document.querySelector(s),page=document.body.dataset.page;
const items=Object.entries(P).flatMap(([cat,t])=>t.split("\n").map(l=>{const[n,g,pk,q,s,u]=l.split("|");return{cat,n,g,pk,q:+q,s,u:u||""}}));
const cats=Object.keys(P);
const A='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SEARCH='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.8"/><path d="m13.5 13.5 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const wa=m=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`;
const btn=(m,t="Enquire on WhatsApp",c="")=>`<a class="btn ${c}" target="_blank" rel="noopener" href="${wa(m)}">${t}${A}</a>`;
const pages=[["index","Home"],["products","Products"],["contact","Contact"],["compliance","Pharmacy information"]];
const nav=pages.map(([f,t])=>`<a href="${f}.html"${f==page?' aria-current="page"':""}>${t}</a>`).join("");
const cr=(name)=>typeof CREDITS!=="undefined"?CREDITS[name]||"":"";
const photo=(s,alt,c="",u="",credit="")=>u?`<figure class="ph ${c}"${credit?` data-credit="${credit}"`:""}><img src="${u}" alt="${alt}" loading="lazy" decoding="async"><figcaption>${alt}</figcaption></figure>`:'<figure class="ph empty"><figcaption>Photo to be added</figcaption></figure>';
const sec=(h,b,c="",id="",eyebrow="",more="")=>`<section class="band ${c}"${id?` id="${id}"`:""}><div class="wrap">${eyebrow?`<span class="eyebrow">${eyebrow}</span>`:""}<div class="band-head"><h2>${h}</h2>${more}</div>${b}</div></section>`;
const card=p=>`<article class="card"><div class="card-img"><img src="${p.u}" alt="${p.n}" loading="lazy" decoding="async"${p.u&&cr(p.n)?` data-credit="${cr(p.n)}"`:""}></div><div class="card-body"><span class="card-cat">${p.cat}</span><h3>${p.n}</h3><p class="generic">${p.g==="-"?"Generic name not listed":p.g}</p><div class="card-meta"><span class="pill">Pack: ${p.pk}</span>${p.cat==="Medicines"?'<span class="pill rx">Rx only</span>':""}<span class="pill ${p.q?"ok":"out"}">${p.q?"In stock":"Out of stock"}</span></div><a class="card-enq" target="_blank" rel="noopener" href="${wa("Hello, is "+p.n+" available?")}">Enquire on WhatsApp ${A}</a></div></article>`;
const table=(h,r)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${r.map(a=>`<tr>${a.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const who=()=>`<div class="split">${C.pharmacistPhoto?`<img src="${C.pharmacistPhoto}" alt="Registered pharmacist">`:'<div class="portrait">Registered pharmacist<br>photograph placeholder<br><small>To be added before launch</small></div>'}<dl>${Object.entries(C.pharmacist).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`;
const map=()=>`<iframe title="Map placeholder for ${C.map}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(C.map)}&output=embed"></iframe><p>Placeholder location, not a real shop.</p>`;
const editorial=(key,alt,cls)=>photo(C.editorial?.[key]?.q||"",alt,cls,C.editorial?.[key]?.src||"",C.editorial?.[key]?.credit||"");
const heroShots=()=>(C.heroShots||[]).map((s,i)=>`<figure class="hero-shot s${i+1}"${s.credit?` data-credit="${s.credit}"`:""}><img src="${s.src}" alt="${s.alt}" width="480" height="480" loading="eager" decoding="async"${i===0?' fetchpriority="high"':""}><figcaption class="sr-only">${s.alt}</figcaption></figure>`).join("");

const V={
  index:()=>`<section class="hero" aria-label="Aarogya Pharmacy">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <span class="hero-eyebrow"><span class="dot"></span>Greater Noida · Sample pharmacy</span>
          <h1>Everyday healthcare,<br><em>handled with care.</em></h1>
          <p class="hero-lead">Medicines, wellness and first-aid essentials with clear stock information and registered pharmacist guidance at the counter.</p>
          <div class="hero-actions"><a class="btn white" href="products.html">Browse all ${items.length} products${A}</a><a class="btn outline" href="compliance.html">Licence &amp; pharmacist${A}</a></div>
          <div class="hero-trust"><span>Form 20 &amp; 21 licence (sample)</span><span>Registered pharmacist</span><span>No online medicine sale</span></div>
        </div>
        <div class="hero-showcase" aria-label="Everyday healthcare products">${heroShots()}</div>
      </div>
      <div class="hero-foot"><div class="wrap"><span>${items.length} sample products</span><span>${cats.length} healthcare categories</span><span>Updated ${C.updated}</span><span>Real packshots · Apollo Pharmacy catalogue</span></div></div>
    </section>`
  +`<div class="quickbar"><div class="wrap quick-grid">
      <a href="products.html"><span class="q-ico">${SEARCH}</span><span><b>Find a product</b><small>Search ${items.length} sample items</small></span>${A}</a>
      <a href="products.html?c=Medicines"><span class="q-ico">✚</span><span><b>Medicines &amp; Rx</b><small>Prescription requirements</small></span>${A}</a>
      <a href="compliance.html"><span class="q-ico">▤</span><span><b>Licence &amp; stock</b><small>Form 20/21 · Demo data</small></span>${A}</a>
      <a href="contact.html"><span class="q-ico">◎</span><span><b>Visit or enquire</b><small>${C.hours}</small></span>${A}</a>
    </div></div>`
  +`<section class="band"><div class="wrap"><div class="band-head"><div><span class="eyebrow">Browse the catalogue</span><h2>Shop by category</h2></div><a class="text-link" href="products.html">All ${items.length} products${A}</a></div>
      <div class="cat-grid">${cats.map(c=>`<a class="cat-tile" href="products.html?c=${encodeURIComponent(c)}"><div class="cat-pic"><img src="${C.catShots?.[c]||""}" alt="" loading="lazy" decoding="async"></div><div class="cat-info"><b>${c}</b><small>${items.filter(p=>p.cat===c).length} products</small></div>${A}</a>`).join("")}</div>
    </div></section>`
  +`<section class="band tint"><div class="wrap"><div class="band-head"><div><span class="eyebrow">Everyday essentials</span><h2>Popular products</h2></div><a class="text-link" href="products.html">View full catalogue${A}</a></div>
      <div class="grid">${[0,8,17,25,33,41,2,13].map(i=>card(items[i])).join("")}</div>
      <p class="band-note">Sample products shown with generic name, pack size and demo stock. No prices or online checkout. Prescription medicines require a valid prescription.</p>
    </div></section>`
  +`<section class="band"><div class="wrap"><div class="band-head"><div><span class="eyebrow">How this pharmacy works</span><h2>Clear guidance, before you ask</h2></div></div>
      <div class="service-grid">
        <div class="service rx"><span class="s-num">01</span><h3>Prescription medicines</h3><p>Schedule H and Schedule X medicines are dispensed only against a valid prescription from a registered medical practitioner. Do not send prescriptions or patient details to this demo website.</p><a class="text-link" href="compliance.html">Read prescription guardrails${A}</a></div>
        <div class="service"><span class="s-num">02</span><h3>How to enquire</h3><ol class="steps"><li>Find the product in the catalogue or search bar.</li><li>Check the pack, generic name and sample stock status.</li><li>Message the pharmacy on WhatsApp or visit the counter. A pharmacist confirms availability.</li></ol></div>
        <div class="service"><span class="s-num">03</span><h3>Transparent disclosures</h3><p>Licence forms, pharmacist registration, stock and contact details are displayed openly as <b>DEMO DATA</b>. This site does not sell medicines online, advertise prices, or accept payment.</p><a class="text-link" href="compliance.html">View full pharmacy information${A}</a></div>
      </div>
    </div></section>`
  +`<section class="band tint"><div class="wrap"><div class="band-head"><div><span class="eyebrow">Verified before launch</span><h2>Pharmacy information at a glance</h2></div><a class="text-link" href="compliance.html">Full disclosure &amp; credits${A}</a></div>
      <div class="info-grid">
        <div class="info-card"><h3>Licence &amp; pharmacist</h3><dl><dt>Drug licence numbers</dt><dd>DEMO-20-0000, DEMO-21-0000</dd><dt>Licence forms</dt><dd>Form 20 and Form 21 (sample)</dd><dt>Registered pharmacist</dt><dd>${C.pharmacist.Name} · ${C.pharmacist["UP Pharmacy Council registration"]}</dd></dl><p class="mini">All fields are sample data, not verified credentials.</p></div>
        <div class="info-card"><h3>Genuine stock &amp; safety</h3><p>Products are listed with generic name, pack and sample availability. Prescription-only items are marked <b>Rx only</b>. No habit-forming or psychotropic drugs are offered for online sale.</p><p class="mini">Stock last updated ${C.updated}.</p></div>
        <div class="info-card"><h3>Visit or contact</h3><p>${C.address}<br>${C.hours}<br>${C.phone} · ${C.email}</p><div class="info-actions">${btn("Hello Aarogya Pharmacy, I have an enquiry.","WhatsApp","sm")}<a class="btn alt sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.map)}">Directions${A}</a></div></div>
      </div>
    </div></section>`
  +`<section class="band"><div class="wrap"><div class="band-head"><div><span class="eyebrow">Quick answers</span><h2>Frequently asked questions</h2></div></div>
      <div class="faq">
        <details open><summary>Can I order medicines online from this website?</summary><p>No. In line with UPFSDA and Drugs and Cosmetics Rules, 1945 online-safety guardrails, this demonstration site does not accept medicine orders, advertise prices, take payment, or sell habit-forming or psychotropic drugs online.</p></details>
        <details><summary>How do I check whether a product is available?</summary><p>Search or filter the <a href="products.html">product catalogue</a> to see the sample pack size, generic name and stock status, then contact the pharmacy on WhatsApp or visit the counter. All stock figures are demo data.</p></details>
        <details><summary>Where do I submit a prescription?</summary><p>Do not upload or send prescriptions to this demonstration site. Prescription medicines are dispensed at the pharmacy counter against a valid prescription from a registered medical practitioner.</p></details>
        <details><summary>Are the licence and pharmacist details real?</summary><p>No. Every licence number, pharmacist registration, address, phone number and stock figure is clearly marked DEMO DATA and must be replaced with verified records before publication.</p></details>
      </div>
    </div></section>`,
  products:()=>`<section class="page-head"><div class="wrap"><span class="eyebrow">Sample catalogue · Updated ${C.updated}</span><h1>Products</h1><p>${items.length} sample products across ${cats.length} categories. Prescription medicines need a valid prescription; no prices or online checkout.</p></div></section>
    <section class="band catalog"><div class="wrap">
      <div class="notice">This demonstration site does not sell medicines online, accept payment, or advertise prices. Enquiries go to WhatsApp; a registered pharmacist confirms availability and prescription requirements.</div>
      <div class="filters"><div class="search-wrap">${SEARCH}<input id="q" type="search" placeholder="Search by product or generic name" aria-label="Search products"></div><div class="chips" role="group" aria-label="Filter by category">${["All",...cats].map(c=>`<button type="button" data-c="${c}" aria-pressed="false">${c}${c==="All"?` (${items.length})`:` (${items.filter(p=>p.cat===c).length})`}</button>`).join("")}</div></div>
      <p id="n" class="count" aria-live="polite"></p><div class="grid">${items.map(card).join("")}</div>
    </div></section>`,
  contact:()=>`<section class="page-head"><div class="wrap"><span class="eyebrow">Get in touch · Demo details</span><h1>Contact us</h1><p>Address, hours and enquiry options for the sample pharmacy.</p></div></section>
    <section class="band"><div class="wrap"><div class="contact-layout">
      <div class="contact-card"><h2>${C.name}</h2><p>${C.address}</p><div class="contact-grid"><div><h3>Phone</h3><p>${C.phone}</p></div><div><h3>Email</h3><p>${C.email}</p></div><div><h3>Hours</h3><p>${C.hours}</p></div><div><h3>Pharmacist</h3><p>${C.pharmacist.Name}</p></div></div><div class="info-actions">${btn("Hello, I have an enquiry.","Enquire on WhatsApp")}<a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.map)}">Get directions${A}</a></div><p class="mini">Sample contact details. Not a live pharmacy.</p></div>
      <div class="form-card"><h2>Send an enquiry</h2><p class="mini">Your message opens in WhatsApp. Please do not send prescriptions, medical records or personal health information to this demonstration site.</p><form><label>Name<input name="n" required autocomplete="name"></label><label>Phone number<input name="p" type="tel" required autocomplete="tel"></label><label>Message<textarea name="m" required></textarea></label><button class="btn" type="submit">Send on WhatsApp${A}</button></form></div>
    </div>
    <div class="map-block"><h2>Find us</h2>${map()}<p class="mini">Placeholder location, not a real shop. <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.map)}">Open in Google Maps${A}</a></p></div></div></section>`,
  compliance:()=>`<section class="page-head"><div class="wrap"><span class="eyebrow">Statutory information · Demo</span><h1>Pharmacy information</h1><p>Licence, pharmacist, stock and online-safety disclosures prepared for UPFSDA transparency expectations.</p></div></section>
    <section class="band"><div class="wrap"><p class="notice">All details on this page are DEMO DATA.<br>Stock information last updated: ${C.updated}. Replace every sample field with verified licence and pharmacist records before launch.</p>
      <div class="band-head" style="margin-top:24px"><h2>Licence details</h2><a class="text-link" href="compliance.html#credits">Photo credits${A}</a></div>
      <p>Retail drug licence details are displayed here in line with Uttar Pradesh Food Safety and Drug Administration (UPFSDA) and Drugs and Cosmetics Rules, 1945 disclosure expectations.</p>
      ${table(["Item","Detail"],[...C.licence,["Licensed premises",C.address]])}
      <div class="band-head" style="margin-top:30px"><h2>Registered pharmacist</h2></div>${who()}
    </div></section>
    <section class="band tint"><div class="wrap"><span class="eyebrow">Online-safety guardrails</span><div class="band-head"><h2>Prescription and online-safety guardrails</h2></div>
      <div class="guardrails"><div><h3>Prescription medicines</h3><p>Schedule H and Schedule X medicines are dispensed only against a valid prescription from a registered medical practitioner. No prescription medicine is supplied on enquiry alone.</p></div><div><h3>No online medicine sale</h3><p>This demonstration website does not take medicine orders, display medicine prices, accept online payment, or sell habit-forming / psychotropic drugs online.</p></div><div><h3>Privacy and enquiries</h3><p>WhatsApp and form messages are enquiries only, not sales or prescription submissions. Do not send patient details or prescriptions to this demo site.</p></div><div><h3>Assistance and grievance</h3><p>For assistance or complaints, contact the pharmacist in charge on ${C.phone} or ${C.email} during ${C.hours}. Sample contact details.</p></div></div>
    </div></section>
    <section class="band"><div class="wrap"><div class="band-head"><h2>Medicine stock</h2><span class="mini">Generic name, manufacturer, pack, status and quantity · Sample data</span></div>
      <div class="search-wrap" style="margin:14px 0">${SEARCH}<input id="f" type="search" placeholder="Filter the stock table" aria-label="Search stock"></div>
      ${table(["Product","Brand","Generic","Manufacturer","Pack","Status",...(C.showQty?["Quantity"]:[]),"Updated"],items.filter(p=>["Medicines","Vitamins & Supplements","First Aid"].includes(p.cat)).map(p=>[p.n,"Sample brand",p.g,"Sample maker",p.pk,p.q?"Available":"Out of stock",...(C.showQty?[p.q]:[]),C.updated]))}
      ${C.hospital?sec("Hospital pharmacy price disclosure",table(["Manufacturer","Brand","Generic","PTR","PTC"],C.prices)):""}
    </div></section>
    <section class="band tint"><div class="wrap"><div class="info-grid">
      <div class="info-card"><h3>About us</h3><p>Aarogya is a fictional pharmacy in Greater Noida, created to show how a pharmacy can serve its customers openly. We value honesty, privacy and patience.</p></div>
      <div class="info-card"><h3>How we look after you</h3><ol class="steps"><li>We listen to your question</li><li>We check the prescription where one is needed</li><li>We tell you plainly what is available</li></ol></div>
      <div class="info-card"><h3>Website QR code</h3><p>Placeholder for a QR code linking to the verified pharmacy licence record. Do not publish an unverified or fabricated QR code.</p><div class="portrait sm">QR code placeholder</div></div>
    </div>
    <div class="about-pic">${editorial("interior","Illustrative store photograph","wide")}</div>
    </div></section>
    <section class="band" id="credits"><div class="wrap"><span class="eyebrow">Attribution</span><div class="band-head"><h2>Photo credits</h2></div>
      <p>Product packshots are sourced from the Apollo Pharmacy catalogue (images.apollo247.in), cut out from their white background or set on a clean white matte for this demonstration. Editorial store photographs are from Wikimedia Commons. Select a name to view its source page.</p>
      <div class="credits">${Object.entries(typeof CREDITS!=="undefined"?CREDITS:{}).map(([name,url])=>`<p><a target="_blank" rel="noopener" href="${url}">${name}</a></p>`).join("")}</div>
    </div></section>`
};

$("#app").innerHTML=V[page]();
document.body.insertAdjacentHTML("afterbegin",
  `<div class="utility"><div class="wrap util-inner"><span><span class="dot"></span>Demo website · sample licence, pharmacist and stock · Not a live pharmacy</span><span class="util-links"><b>Form 20 &amp; 21 (sample)</b><b>Registered pharmacist</b><a href="compliance.html">Pharmacy information ${A}</a></span></div></div>
  <header><div class="wrap head-inner">
    <a class="logo" href="index.html"><i>✚</i><span>Aarogya<small>Pharmacy · Demo</small></span></a>
    <button id="menu" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Toggle menu">Menu</button>
    <form class="head-search" action="products.html" method="get" role="search"><input type="search" name="q" placeholder="Search medicines, health products &amp; categories" aria-label="Search catalogue"><button type="submit" aria-label="Search">${SEARCH}</button></form>
    <nav id="site-nav">${nav}${btn("WhatsApp","WhatsApp","sm")}</nav>
  </div>
  <div class="catbar"><div class="wrap catbar-inner"><b>Categories</b>${cats.map(c=>`<a href="products.html?c=${encodeURIComponent(c)}">${c}</a>`).join("")}<a class="catbar-all" href="products.html">All ${items.length} products ${A}</a></div></div>
  </header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap footer-inner">
  <div><a class="logo" href="index.html"><i>✚</i><span>Aarogya<small>Pharmacy · Demo</small></span></a><p>${C.name}, fictional demo. ${C.address}. All licence, pharmacist and stock details are sample data.</p></div>
  <div><h3>Quick links</h3><nav aria-label="Footer navigation">${nav}</nav></div>
  <div><h3>Important</h3><p>Prescription medicines need a valid prescription. No online medicine ordering, prices or payment. Do not send prescriptions to this demo site.</p><p>Product photos: Apollo Pharmacy catalogue; editorial photos: Wikimedia Commons. <a href="compliance.html#credits">View photo credits</a>.</p></div>
</div><div class="wrap"><p class="fine">${C.name} · Demonstration template prepared for UPFSDA / Drugs and Cosmetics Rules, 1945 transparency and online-safety guardrails. Verify all details with the licensing authority before publication.</p></div></footer>`);

const menuBtn=$("#menu"),header=$("header");
menuBtn.onclick=e=>menuBtn.setAttribute("aria-expanded",header.classList.toggle("open"));
header.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{header.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}));

document.querySelectorAll("[data-credit]").forEach(el=>{
  el.style.cursor="zoom-in";
  el.addEventListener("click",()=>window.open(el.dataset.credit,"_blank","noopener"));
});

if(page==="products"){
  const q0=new URLSearchParams(location.search).get("q")||"";
  if(q0)$("#q").value=q0;
  let c=new URLSearchParams(location.search).get("c")||"All";
  const run=()=>{let n=0;document.querySelectorAll(".card").forEach((e,i)=>{const p=items[i],ok=(c==="All"||p.cat===c)&&(p.n+" "+p.g).toLowerCase().includes($("#q").value.toLowerCase());e.hidden=!ok;n+=ok});$("#n").textContent=n?`Showing ${n} of ${items.length} sample products`:"No match. Try another name or choose All.";document.querySelectorAll("[data-c]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===c)))};
  $("#q").oninput=run;document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{c=b.dataset.c;run()});run();
}
if($("#f"))$("#f").oninput=e=>e.target.closest("section").querySelector("tbody").querySelectorAll("tr").forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
if($("form")&&page==="contact")$("form").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);window.open(wa(`Name: ${d.get("n")}\nPhone: ${d.get("p")}\n${d.get("m")}`),"_blank","noopener")};
