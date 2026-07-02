/* ============================================================
   DADOS — em produção viriam de uma API. Mantidos aqui como
   mock estruturado para facilitar a integração futura.
   ============================================================ */
const HOTELS = [
  { name:"Palácio Aurora", city:"Paris, França", rating:4.9, reviews:482, price:1240, img:"1566073771259-6a8506099945" },
  { name:"Burj Al Sands", city:"Dubai, EAU", rating:5.0, reviews:731, price:2180, img:"1512453979798-5ea266f8880c" },
  { name:"Ilha Serena Resort", city:"Maldivas", rating:4.8, reviews:356, price:2890, img:"1573843981267-be1999ff37cd" },
  { name:"Torre Kinkaku", city:"Tóquio, Japão", rating:4.7, reviews:604, price:980, img:"1540959733332-eab4deabeeaf" },
  { name:"The Manhattan Crest", city:"Nova York, EUA", rating:4.8, reviews:912, price:1560, img:"1496442226666-8d4d0e62e6e9" },
  { name:"Regent Thames House", city:"Londres, Reino Unido", rating:4.6, reviews:398, price:1120, img:"1513635269975-59663e0ac1ad" },
  { name:"Casa Mirador", city:"Barcelona, Espanha", rating:4.7, reviews:275, price:890, img:"1583422409516-2895a77efded" },
  { name:"Vista Copacabana", city:"Rio de Janeiro, Brasil", rating:4.9, reviews:521, price:760, img:"1483729558449-99ef09a8c325" },
];

const DESTINATIONS = [
  { name:"Paris", count:214, img:"1502602898657-3e91760cbb34" },
  { name:"Dubai", count:186, img:"1512453979798-5ea266f8880c" },
  { name:"Maldivas", count:97,  img:"1573843981267-be1999ff37cd" },
  { name:"Tóquio", count:245, img:"1540959733332-eab4deabeeaf" },
  { name:"Nova York", count:301, img:"1496442226666-8d4d0e62e6e9" },
  { name:"Londres", count:178, img:"1513635269975-59663e0ac1ad" },
  { name:"Barcelona", count:132, img:"1583422409516-2895a77efded" },
  { name:"Rio de Janeiro", count:159, img:"1483729558449-99ef09a8c325" },
];

const TESTIMONIALS = [
  { name:"Marina Costa", country:"Brasil", quote:"A reserva foi rápida e o hotel superou todas as expectativas. Atendimento impecável do início ao fim.", avatar:"women/32" },
  { name:"James Whitfield", country:"Reino Unido", quote:"Best booking experience I've had. The prices were unbeatable and the support team answered instantly.", avatar:"men/45" },
  { name:"Haruto Sato", country:"Japão", quote:"サービスがとても丁寧で、ホテルの質も期待以上でした。また利用したいです。", avatar:"men/68" },
  { name:"Camille Dubois", country:"França", quote:"Une plateforme élégante, simple à utiliser, avec une sélection d'hôtels vraiment premium.", avatar:"women/65" },
];

const GALLERY = [
  "1566073771259-6a8506099945","1611892440504-42a792e24d32","1582719478250-c89cae4dc85b",
  "1520250497591-112f2f40a3f4","1571003123894-1f0594d2b5d9","1520277739336-7bf67edfa768",
  "1512453979798-5ea266f8880c","1499793983690-e29da59ef1c2","1591088398332-8a7791972843",
  "1445019980597-93fa8acb246c","1590490360182-c33d57733427","1560347876-aeef00ee58a1"
];

const unsplash = (id, w=800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

function starIcon(){
  return `<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>`;
}
function starsRow(n){
  const full = Math.round(n);
  let out = "";
  for(let i=0;i<5;i++){
    out += `<span style="opacity:${i<full?1:.28}">${starIcon()}</span>`;
  }
  return out;
}

/* ---------- render hotel cards ---------- */
const hotelGrid = document.getElementById("hotelGrid");
hotelGrid.innerHTML = HOTELS.map((h,i)=>`
  <article class="hotel-card reveal" style="transition-delay:${(i%4)*70}ms">
    <div class="hotel-media">
      <img src="${unsplash(h.img)}" alt="Fachada e interior de ${h.name}" loading="lazy">
      <button class="fav-btn" aria-label="Favoritar ${h.name}" data-fav>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <span class="hotel-price-tag">R$ ${h.price}<span> / noite</span></span>
    </div>
    <div class="hotel-body">
      <div class="hotel-city">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>
        ${h.city}
      </div>
      <h3 class="hotel-name">${h.name}</h3>
      <div class="hotel-meta">
        <span class="stars">${starsRow(h.rating)}</span>
        <span class="review-count">${h.rating.toFixed(1)} · ${h.reviews} avaliações</span>
      </div>
      <div class="hotel-foot">
        <a href="#" class="hotel-cta">Ver detalhes
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </article>
`).join("");

hotelGrid.addEventListener("click", (e)=>{
  const btn = e.target.closest("[data-fav]");
  if(btn){ e.preventDefault(); btn.classList.toggle("active"); }
});

/* ---------- render destinations ---------- */
document.getElementById("destGrid").innerHTML = DESTINATIONS.map((d,i)=>`
  <a href="#" class="dest-card reveal" style="transition-delay:${(i%4)*70}ms">
    <img src="${unsplash(d.img,700)}" alt="${d.name}" loading="lazy">
    <div class="dest-info">
      <h3>${d.name}</h3>
      <p>${d.count} hotéis disponíveis</p>
    </div>
  </a>
`).join("");

/* ---------- gallery masonry ---------- */
document.getElementById("masonry").innerHTML = GALLERY.map(id=>`
  <div class="masonry-item" data-full="${unsplash(id,1600)}">
    <img src="${unsplash(id,500)}" alt="Foto de hotel StayLux" loading="lazy">
  </div>
`).join("");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.getElementById("masonry").addEventListener("click", (e)=>{
  const item = e.target.closest(".masonry-item");
  if(!item) return;
  lightboxImg.src = item.dataset.full;
  lightboxImg.alt = "Imagem ampliada de hotel StayLux";
  lightbox.classList.add("open");
});
function closeLightbox(){ lightbox.classList.remove("open"); lightboxImg.src=""; }
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e)=>{ if(e.target===lightbox) closeLightbox(); });
document.addEventListener("keydown", (e)=>{ if(e.key==="Escape") closeLightbox(); });

/* ---------- testimonials carousel ---------- */
const testiTrack = document.getElementById("testiTrack");
const testiDots = document.getElementById("testiDots");
testiTrack.innerHTML = TESTIMONIALS.map((t,i)=>`
  <div class="testi-slide ${i===0?'active':''}" data-index="${i}">
    <img class="testi-avatar" src="https://randomuser.me/api/portraits/${t.avatar}.jpg" alt="${t.name}" loading="lazy">
    <div class="testi-stars">${starIcon().repeat(5)}</div>
    <p class="testi-quote">“${t.quote}”</p>
    <div class="testi-name">${t.name}</div>
    <div class="testi-country">${t.country}</div>
  </div>
`).join("");
testiDots.innerHTML = TESTIMONIALS.map((_,i)=>`<button aria-label="Depoimento ${i+1}" class="${i===0?'active':''}" data-i="${i}"></button>`).join("");

let testiIndex = 0;
function showTesti(i){
  testiIndex = i;
  testiTrack.querySelectorAll(".testi-slide").forEach(s=>s.classList.toggle("active", +s.dataset.index===i));
  testiDots.querySelectorAll("button").forEach(b=>b.classList.toggle("active", +b.dataset.i===i));
}
testiDots.addEventListener("click", (e)=>{
  const b = e.target.closest("button");
  if(b) showTesti(+b.dataset.i);
});
let testiTimer = setInterval(()=> showTesti((testiIndex+1)%TESTIMONIALS.length), 5000);
document.getElementById("depoimentos").addEventListener("mouseenter", ()=>clearInterval(testiTimer));
document.getElementById("depoimentos").addEventListener("mouseleave", ()=>{
  testiTimer = setInterval(()=> showTesti((testiIndex+1)%TESTIMONIALS.length), 5000);
});

/* ---------- map (styled SVG map with pins, no external API key required) ---------- */
const MAP_PINS = [
  { x:18, y:34, name:"Paris" }, { x:58, y:40, name:"Dubai" }, { x:70, y:58, name:"Maldivas" },
  { x:87, y:38, name:"Tóquio" }, { x:8, y:30, name:"Nova York" }, { x:20, y:26, name:"Londres" },
  { x:16, y:44, name:"Barcelona" }, { x:22, y:70, name:"Rio de Janeiro" },
];
const mapShell = document.getElementById("mapShell");
mapShell.innerHTML = `
  <svg viewBox="0 0 100 45" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M4 0H0V4" fill="none" stroke="var(--border)" stroke-width="0.15"/>
      </pattern>
    </defs>
    <rect width="100" height="45" fill="var(--bg-alt)"/>
    <rect width="100" height="45" fill="url(#grid)"/>
    ${MAP_PINS.map(p=>`
      <g class="map-pin" data-name="${p.name}" transform="translate(${p.x},${p.y})">
        <circle class="pulse" r="1.6" fill="var(--gold)"/>
        <circle r="1.6" fill="var(--gold)" stroke="var(--surface)" stroke-width="0.4"/>
      </g>
    `).join("")}
  </svg>
  <div class="map-tooltip" id="mapTooltip"></div>
`;
const mapTooltip = document.getElementById("mapTooltip");
mapShell.querySelectorAll(".map-pin").forEach(pin=>{
  pin.addEventListener("mouseenter", (e)=>{
    const rect = mapShell.getBoundingClientRect();
    const pinRect = pin.getBoundingClientRect();
    mapTooltip.textContent = pin.dataset.name;
    mapTooltip.style.left = (pinRect.left - rect.left + pinRect.width/2) + "px";
    mapTooltip.style.top = (pinRect.top - rect.top) + "px";
    mapTooltip.classList.add("show");
  });
  pin.addEventListener("mouseleave", ()=> mapTooltip.classList.remove("show"));
});

/* ---------- header scroll state ---------- */
const header = document.getElementById("site-header");
window.addEventListener("scroll", ()=>{
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive:true });

/* ---------- hero parallax ---------- */
const heroBg = document.getElementById("heroBg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduceMotion){
  window.addEventListener("scroll", ()=>{
    const y = window.scrollY;
    if(y < window.innerHeight){
      heroBg.style.transform = `translateY(${y*0.35}px) scale(${1+y*0.0003})`;
    }
  }, { passive:true });
}

/* ---------- scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold:.15 });
document.querySelectorAll(".reveal").forEach(el=> revealObserver.observe(el));

/* ---------- theme toggle (respeita preferência salva na sessão) ---------- */
const themeToggle = document.getElementById("themeToggle");
const root = document.body;
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.setAttribute("data-theme", prefersDark ? "dark" : "light");
themeToggle.addEventListener("click", ()=>{
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
});

/* ---------- form handlers (demo — sem backend) ---------- */
document.getElementById("searchForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  document.getElementById("hoteis").scrollIntoView({ behavior:"smooth" });
});
document.getElementById("newsletterForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const original = btn.textContent;
  btn.textContent = "Inscrito ✓";
  e.target.querySelector("input").value = "";
  setTimeout(()=> btn.textContent = original, 2200);
});

/* ---------- init lucide icons (mobile menu placeholder) ---------- */
window.addEventListener("load", ()=>{ if(window.lucide) lucide.createIcons(); });
