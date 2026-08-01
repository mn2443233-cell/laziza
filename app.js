/* =========================================================
   LA ZIZA — app.js
   Toute la logique front (panier, menu, réservation, galerie, avis).
   -----------------------------------------------------------------
   ⚠️ DONNÉES DE DÉMONSTRATION :
   Le tableau MENU_DATA reprend la carte affichée en boutique (photo
   fournie). Les plats "petit-déjeuner / dîner" n'avaient pas de prix
   visibles sur l'affiche → price:null + "Prix sur demande".
   L'administrateur pourra remplacer/compléter ces données depuis le
   futur back-office (voir README.md → section Base de données).
   ========================================================= */

const RESTAURANT = {
  name: "LA ZIZA",
  tagline: "Le goût qui rassemble, l'expérience qui reste.",
  phoneDisplay: "77 888 98 58",
  phoneIntl: "+221 77 888 98 58",
  whatsapp: "221778889858", // format wa.me sans "+"
  email: "contact@laziza.sn",
  address: "Dakar, Sénégal",
  hours: [
    { day: "Lundi – Jeudi", h: "09h00 – 00h00" },
    { day: "Vendredi – Samedi", h: "09h00 – 02h00" },
    { day: "Dimanche", h: "10h00 – 00h00" },
  ],
  currency: "FCFA",
  deliveryFee: 1000,
  deliveryMin: 3000,
  deliveryZones: ["Dakar Plateau", "Médina", "Point E", "Sacré-Cœur", "Mermoz", "Ouakam", "Almadies", "Liberté 6"],
};

/* ---------------- MENU (données réelles issues de la carte LA ZIZA) ---------------- */
const MENU_DATA = [
  // --- Pizzeria ---
  { id:"pz1", cat:"pizzas", name:"Pizza Reine (Grande)", desc:"Base tomate, jambon, champignons, mozzarella fondante.", price:4000, img:"assets/menu-board-web.jpg", badges:["popular"] },
  { id:"pz1s", cat:"pizzas", name:"Pizza Reine (Petit modèle)", desc:"La même gourmandise, format individuel.", price:3000, img:"assets/menu-board-web.jpg" },
  { id:"pz2", cat:"pizzas", name:"Pizza Chawarma (Grande)", desc:"Viande façon chawarma, sauce maison, mozzarella.", price:5000, img:"assets/menu-board-web.jpg", badges:["new"] },
  { id:"pz2s", cat:"pizzas", name:"Pizza Chawarma (Petit modèle)", desc:"Format individuel de notre pizza signature.", price:4000, img:"assets/menu-board-web.jpg" },
  { id:"pz3", cat:"pizzas", name:"Pizza Fermière (Grande)", desc:"Légumes frais, fromage fondu, base généreuse.", price:5000, img:"assets/menu-board-web.jpg" },
  { id:"pz3s", cat:"pizzas", name:"Pizza Fermière (Petit modèle)", desc:"Version individuelle de la pizza fermière.", price:4000, img:"assets/menu-board-web.jpg" },
  { id:"pz4", cat:"pizzas", name:"Pizza Bolognaise (Grande)", desc:"Viande hachée mijotée, sauce tomate maison.", price:5000, img:"assets/menu-board-web.jpg" },
  { id:"pz5", cat:"pizzas", name:"Pizza Margarina (Grande)", desc:"Tomate, mozzarella, basilic. La grande classique.", price:4000, img:"assets/menu-board-web.jpg" },
  { id:"pz5s", cat:"pizzas", name:"Pizza Margarina (Petit modèle)", desc:"Format individuel de la classique.", price:3000, img:"assets/menu-board-web.jpg" },

  // --- Burgers / Fataya / Poulet ---
  { id:"bg1", cat:"burgers", name:"Hamburger complet", desc:"Steak grillé, crudités fraîches, sauce maison, pain moelleux.", price:2000, img:"assets/menu-board-web.jpg", badges:["popular"] },
  { id:"bg2", cat:"burgers", name:"Hamburger", desc:"Le classique LA ZIZA, simple et généreux.", price:1500, img:"assets/menu-board-web.jpg" },
  { id:"ft1", cat:"burgers", name:"Fataya complet", desc:"Chausson frit garni, servi complet avec accompagnement.", price:1000, img:"assets/menu-board-web.jpg" },
  { id:"ft2", cat:"burgers", name:"Fataya", desc:"Le chausson frit LA ZIZA, format simple.", price:700, img:"assets/menu-board-web.jpg" },
  { id:"pl1", cat:"burgers", name:"Poulet entier", desc:"Poulet grillé entier, mariné maison, à partager.", price:6000, img:"assets/menu-board-web.jpg" },
  { id:"pl2", cat:"burgers", name:"Demi-poulet", desc:"Poulet grillé mariné, demi portion.", price:3000, img:"assets/menu-board-web.jpg" },

  // --- Chawarma / Sandwichs ---
  { id:"cw1", cat:"sandwichs", name:"Chawarma", desc:"Viande marinée, sauce à l'ail, pain pita chaud.", price:1500, img:"assets/menu-board-web.jpg", badges:["popular"] },
  { id:"cw2", cat:"sandwichs", name:"Chawarma Royal", desc:"Version généreuse avec suppléments.", price:2000, img:"assets/menu-board-web.jpg" },
  { id:"sw1", cat:"sandwichs", name:"Sandwich Royal", desc:"Notre sandwich signature, garni généreusement.", price:2000, img:"assets/menu-board-web.jpg" },
  { id:"sw2", cat:"sandwichs", name:"Sandwich Viande", desc:"Viande grillée, crudités, sauce maison.", price:1000, img:"assets/menu-board-web.jpg" },
  { id:"sw3", cat:"sandwichs", name:"Sandwich Poulet", desc:"Poulet grillé, crudités fraîches, sauce maison.", price:1500, img:"assets/menu-board-web.jpg" },
  { id:"sw4", cat:"sandwichs", name:"Norvégienne", desc:"Sandwich façon norvégienne, recette maison.", price:1500, img:"assets/menu-board-web.jpg" },

  // --- Tacos ---
  { id:"tc1", cat:"tacos", name:"Tacos Mix", desc:"Viande, poulet, frites, fromage fondu, sauces au choix.", price:3000, img:"assets/menu-board-web.jpg", badges:["popular"] },
  { id:"tc2", cat:"tacos", name:"Tacos", desc:"Format généreux, garniture au choix, sauces maison.", price:2500, img:"assets/menu-board-web.jpg" },
  { id:"tc3", cat:"tacos", name:"Tacos (petit format)", desc:"Format individuel, idéal en solo.", price:2000, img:"assets/menu-board-web.jpg" },

  // --- Plats sénégalais - petit déjeuner (prix à définir par l'admin) ---
  { id:"sn1", cat:"senegal", name:"Thiébou Diaga", desc:"Riz au poisson façon petit-déjeuner, recette traditionnelle.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn2", cat:"senegal", name:"Thiébou Jën bou Wékh", desc:"Riz au poisson, sauce blanche parfumée.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn3", cat:"senegal", name:"Thiébou Jën bou Khonkhou", desc:"Riz au poisson, sauce rouge relevée.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn4", cat:"senegal", name:"Yassa", desc:"Oignons confits, citron, moutarde — poulet ou poisson.", price:null, img:"assets/menu-board-web.jpg", badges:["popular"] },
  { id:"sn5", cat:"senegal", name:"Mafé", desc:"Sauce à la pâte d'arachide, viande mijotée.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn6", cat:"senegal", name:"Makhalou Salome", desc:"Spécialité maison, recette traditionnelle.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn7", cat:"senegal", name:"Thiébou Nar", desc:"Riz mijoté façon maison.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn8", cat:"senegal", name:"Thiébou Yapp", desc:"Riz à la viande, recette traditionnelle.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn9", cat:"senegal", name:"Soupou Kanja", desc:"Sauce gombo traditionnelle.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn10", cat:"senegal", name:"Thiébou Niébé", desc:"Riz aux haricots, plat convivial.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn11", cat:"senegal", name:"Cébon", desc:"Spécialité maison du chef.", price:null, img:"assets/menu-board-web.jpg" },
  // --- Plats sénégalais - dîner ---
  { id:"sn12", cat:"senegal", name:"Vermicelle", desc:"Vermicelle sauté façon maison, en accompagnement du soir.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn13", cat:"senegal", name:"Thiéré Bassé", desc:"Couscous de mil pilé, recette traditionnelle.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn14", cat:"senegal", name:"Couscous", desc:"Couscous mijoté, garniture du jour.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn15", cat:"senegal", name:"Ndambé Yapp", desc:"Niébé mijoté à la viande.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn16", cat:"senegal", name:"Mbakhal Yapp", desc:"Riz au pain de singe et à la viande.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn17", cat:"senegal", name:"Petit Pois", desc:"Sauce petits pois façon maison.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn18", cat:"senegal", name:"Lakh", desc:"Bouillie de mil sucrée, dessert ou repas léger.", price:null, img:"assets/menu-board-web.jpg" },
  { id:"sn19", cat:"senegal", name:"Firi Ndieune", desc:"Spécialité de riz du soir, recette maison.", price:null, img:"assets/menu-board-web.jpg" },

  // --- Boissons (démo) ---
  { id:"bv1", cat:"boissons", name:"Jus de bissap maison", desc:"Pressé frais chaque jour, peu sucré.", price:1000, img:"assets/counter-web.jpg", badges:["new"] },
  { id:"bv2", cat:"boissons", name:"Jus de bouye", desc:"Jus de pain de singe, onctueux et rafraîchissant.", price:1000, img:"assets/counter-web.jpg" },
  { id:"bv3", cat:"boissons", name:"Jus de gingembre", desc:"Pressé maison, servi bien frais.", price:1000, img:"assets/counter-web.jpg" },
  { id:"bv4", cat:"boissons", name:"Boisson gazeuse 33cl", desc:"Sélection de sodas bien frais.", price:500, img:"assets/counter-web.jpg" },
  { id:"bv5", cat:"boissons", name:"Eau minérale 50cl", desc:"Servie fraîche.", price:300, img:"assets/counter-web.jpg" },
];

const CATEGORIES = [
  { id:"populaires", label:"Populaires" },
  { id:"pizzas", label:"Pizzeria" },
  { id:"burgers", label:"Burgers & Poulet" },
  { id:"sandwichs", label:"Chawarma & Sandwichs" },
  { id:"tacos", label:"Tacos" },
  { id:"senegal", label:"Plats Sénégalais" },
  { id:"boissons", label:"Jus & Boissons" },
];

const BADGE_LABEL = { new:"Nouveau", popular:"Populaire", promo:"Promo" };
const BADGE_CLASS = { new:"badge-new", popular:"badge-popular", promo:"badge-promo" };

const fmtPrice = (n) => n == null ? "Prix sur demande" : n.toLocaleString("fr-FR").replace(/,/g,' ') + " FCFA";
const waLink = (msg) => `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ================= CART (persisté en local, propre à cet appareil) ================= */
const Cart = {
  items: JSON.parse(localStorage.getItem("laziza_cart") || "[]"),
  save(){ localStorage.setItem("laziza_cart", JSON.stringify(this.items)); this.render(); },
  add(dish, qty=1){
    const existing = this.items.find(i=>i.id===dish.id);
    if(existing){ existing.qty += qty; } else { this.items.push({ id:dish.id, name:dish.name, price:dish.price, img:dish.img, qty }); }
    this.save();
    showToast(`${dish.name} ajouté au panier`);
    pulseCart();
  },
  remove(id){ this.items = this.items.filter(i=>i.id!==id); this.save(); },
  setQty(id, qty){
    const it = this.items.find(i=>i.id===id);
    if(!it) return;
    it.qty = Math.max(1, qty);
    this.save();
  },
  clear(){ this.items = []; this.save(); },
  count(){ return this.items.reduce((s,i)=>s+i.qty,0); },
  subtotal(){ return this.items.reduce((s,i)=>s+(i.price||0)*i.qty,0); },
  render(){
    const countEls = document.querySelectorAll(".js-cart-count");
    countEls.forEach(el=> el.textContent = this.count());
    const list = document.getElementById("cartItems");
    if(!list) return;
    if(this.items.length===0){
      list.innerHTML = `<div class="cart-empty">Votre panier est vide.<br>Ajoutez un plat depuis le menu 🍔</div>`;
    } else {
      list.innerHTML = this.items.map(i=>`
        <div class="cart-item">
          <img src="${i.img}" alt="${i.name}" loading="lazy">
          <div class="cart-item-info">
            <b>${i.name}</b>
            <div class="cart-item-row">
              <div class="qty-stepper">
                <button aria-label="Diminuer" onclick="Cart.setQty('${i.id}', ${i.qty-1})">−</button>
                <span>${i.qty}</span>
                <button aria-label="Augmenter" onclick="Cart.setQty('${i.id}', ${i.qty+1})">+</button>
              </div>
              <span class="cart-item-price">${fmtPrice(i.price*i.qty)}</span>
            </div>
            <button class="remove-item" onclick="Cart.remove('${i.id}')">Retirer</button>
          </div>
        </div>`).join("");
    }
    const mode = document.querySelector('input[name="orderMode"]:checked')?.value || "retrait";
    const fee = mode === "livraison" && this.items.length ? RESTAURANT.deliveryFee : 0;
    const subtotal = this.subtotal();
    document.getElementById("cartSubtotal").textContent = fmtPrice(subtotal);
    document.getElementById("cartFee").textContent = fee ? fmtPrice(fee) : "—";
    document.getElementById("cartTotal").textContent = fmtPrice(subtotal + fee);
    const checkoutBtn = document.getElementById("checkoutBtn");
    if(checkoutBtn) checkoutBtn.disabled = this.items.length === 0;
  }
};
window.Cart = Cart;

function pulseCart(){
  document.querySelectorAll(".cart-toggle").forEach(b=>{
    b.animate([{transform:"scale(1)"},{transform:"scale(1.15)"},{transform:"scale(1)"}], {duration:320});
  });
}

function showToast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(()=> t.classList.remove("show"), 2600);
}
window.showToast = showToast;

/* ================= MENU RENDER ================= */
let activeCat = "populaires";
let searchTerm = "";
let sortMode = "default";
const favorites = new Set(JSON.parse(localStorage.getItem("laziza_favs") || "[]"));

function dishBadges(dish){
  return (dish.badges||[]).map(b=>`<span class="badge ${BADGE_CLASS[b]}">${BADGE_LABEL[b]}</span>`).join("");
}

function getFilteredDishes(){
  let list = activeCat === "populaires"
    ? MENU_DATA.filter(d => (d.badges||[]).includes("popular"))
    : MENU_DATA.filter(d => d.cat === activeCat);

  if(searchTerm.trim()){
    const q = searchTerm.trim().toLowerCase();
    list = MENU_DATA.filter(d => d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q));
  }
  if(sortMode === "price-asc") list = [...list].sort((a,b)=>(a.price??999999)-(b.price??999999));
  if(sortMode === "price-desc") list = [...list].sort((a,b)=>(b.price??-1)-(a.price??-1));
  return list;
}

function renderMenu(){
  const grid = document.getElementById("dishGrid");
  const dishes = getFilteredDishes();
  if(dishes.length === 0){
    grid.innerHTML = `<div class="empty-state">Aucun plat ne correspond à votre recherche pour le moment.<br>Essayez une autre catégorie 🔎</div>`;
    return;
  }
  grid.innerHTML = dishes.map(d => `
    <article class="dish-card" data-id="${d.id}">
      <div class="dish-media">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <div class="dish-badges">${dishBadges(d)}</div>
      </div>
      <div class="dish-body">
        <div class="dish-top">
          <h4>${d.name}</h4>
          <span class="dish-price">${fmtPrice(d.price)}</span>
        </div>
        <p class="dish-desc">${d.desc}</p>
        ${d.price == null ? `
          <a class="on-demand" href="${waLink(`Bonjour LAZIZA, je souhaite connaître le prix et commander : ${d.name}.`)}" target="_blank" rel="noopener">
            Demander le prix sur WhatsApp →
          </a>` : `
          <div class="dish-foot">
            <div class="qty-stepper" data-qty="1">
              <button type="button" class="qminus" aria-label="Diminuer">−</button>
              <span>1</span>
              <button type="button" class="qplus" aria-label="Augmenter">+</button>
            </div>
            <button type="button" class="add-cart-btn">🛒 Ajouter</button>
            <button type="button" class="fav-btn ${favorites.has(d.id)?'active':''}" aria-label="Favori">${favorites.has(d.id)?'♥':'♡'}</button>
          </div>`}
      </div>
    </article>
  `).join("");

  // wire interactions
  grid.querySelectorAll(".dish-card").forEach(card=>{
    const id = card.dataset.id;
    const dish = MENU_DATA.find(d=>d.id===id);
    const stepper = card.querySelector(".qty-stepper");
    if(stepper){
      const qtyLabel = stepper.querySelector("span");
      stepper.querySelector(".qminus").onclick = ()=>{
        let q = Math.max(1, parseInt(stepper.dataset.qty)-1);
        stepper.dataset.qty = q; qtyLabel.textContent = q;
      };
      stepper.querySelector(".qplus").onclick = ()=>{
        let q = parseInt(stepper.dataset.qty)+1;
        stepper.dataset.qty = q; qtyLabel.textContent = q;
      };
    }
    const addBtn = card.querySelector(".add-cart-btn");
    if(addBtn) addBtn.onclick = ()=> Cart.add(dish, parseInt(stepper.dataset.qty));
    const favBtn = card.querySelector(".fav-btn");
    if(favBtn) favBtn.onclick = ()=>{
      if(favorites.has(id)){ favorites.delete(id); favBtn.classList.remove("active"); favBtn.textContent="♡"; }
      else { favorites.add(id); favBtn.classList.add("active"); favBtn.textContent="♥"; showToast(`${dish.name} ajouté aux favoris`); }
      localStorage.setItem("laziza_favs", JSON.stringify([...favorites]));
    };
  });
}

function initMenuControls(){
  const tabWrap = document.getElementById("menuTabs");
  tabWrap.innerHTML = CATEGORIES.map(c=>`<button class="tab-btn ${c.id===activeCat?'active':''}" data-cat="${c.id}">${c.label}</button>`).join("");
  tabWrap.querySelectorAll(".tab-btn").forEach(btn=>{
    btn.onclick = ()=>{
      activeCat = btn.dataset.cat;
      searchTerm = "";
      document.getElementById("menuSearch").value = "";
      tabWrap.querySelectorAll(".tab-btn").forEach(b=>b.classList.toggle("active", b===btn));
      renderMenu();
    };
  });
  document.getElementById("menuSearch").addEventListener("input", (e)=>{
    searchTerm = e.target.value;
    renderMenu();
  });
  document.getElementById("menuSort").addEventListener("change", (e)=>{
    sortMode = e.target.value;
    renderMenu();
  });
}

/* ================= GALLERY + LIGHTBOX ================= */
const GALLERY = [
  { src:"assets/team-neon-web.jpg", cat:"equipe", label:"L'équipe LA ZIZA", big:true },
  { src:"assets/counter-web.jpg", cat:"restaurant", label:"Notre comptoir" },
  { src:"assets/service-web.jpg", cat:"ambiance", label:"Service en salle" },
  { src:"assets/menu-board-web.jpg", cat:"plats", label:"Notre carte" },
  { src:"assets/logo-web.jpg", cat:"restaurant", label:"Enseigne LA ZIZA" },
  { src:"assets/counter-web.jpg", cat:"coulisses", label:"En cuisine" },
  { src:"assets/service-web.jpg", cat:"clients", label:"Moment convivial" },
  { src:"assets/team-neon-web.jpg", cat:"evenements", label:"Soirée d'équipe" },
];
const GALLERY_FILTERS = [
  {id:"tous", label:"Tout voir"},
  {id:"restaurant", label:"Restaurant"},
  {id:"plats", label:"Plats"},
  {id:"equipe", label:"Équipe"},
  {id:"ambiance", label:"Ambiance"},
  {id:"coulisses", label:"Coulisses"},
  {id:"clients", label:"Clients"},
  {id:"evenements", label:"Événements"},
];
let galleryFilter = "tous";
let lightboxIndex = 0;

function renderGalleryFilters(){
  const wrap = document.getElementById("galleryFilters");
  wrap.innerHTML = GALLERY_FILTERS.map(f=>`<button class="tab-btn ${f.id===galleryFilter?'active':''}" data-f="${f.id}">${f.label}</button>`).join("");
  wrap.querySelectorAll("button").forEach(btn=>{
    btn.onclick = ()=>{
      galleryFilter = btn.dataset.f;
      wrap.querySelectorAll("button").forEach(b=>b.classList.toggle("active", b===btn));
      renderGallery();
    };
  });
}
function currentGalleryList(){
  return galleryFilter === "tous" ? GALLERY : GALLERY.filter(g=>g.cat===galleryFilter);
}
function renderGallery(){
  const grid = document.getElementById("galleryGrid");
  const list = currentGalleryList();
  grid.innerHTML = list.map((g,i)=>`
    <figure class="${g.big?'big':''}" data-i="${i}">
      <img src="${g.src}" alt="${g.label}" loading="lazy">
      <span class="gallery-cat">${g.label}</span>
    </figure>
  `).join("");
  grid.querySelectorAll("figure").forEach(fig=>{
    fig.onclick = ()=> openLightbox(parseInt(fig.dataset.i));
  });
}
function openLightbox(i){
  lightboxIndex = i;
  const list = currentGalleryList();
  document.getElementById("lightboxImg").src = list[i].src;
  document.getElementById("lightboxImg").alt = list[i].label;
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox(){
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}
function navLightbox(dir){
  const list = currentGalleryList();
  lightboxIndex = (lightboxIndex + dir + list.length) % list.length;
  document.getElementById("lightboxImg").src = list[lightboxIndex].src;
  document.getElementById("lightboxImg").alt = list[lightboxIndex].label;
}

/* ================= REVIEWS ================= */
const DEFAULT_REVIEWS = [
  { name:"Aïssatou D.", rating:5, text:"Le tacos mix est juste énorme et super garni. Service rapide, ambiance chaleureuse. On y retourne chaque semaine !" },
  { name:"Moussa K.", rating:5, text:"Le poulet grillé entier est parfaitement mariné. Meilleur rapport qualité-prix du quartier." },
  { name:"Fatou S.", rating:4, text:"Très bon accueil, la pizza chawarma est originale et bien réalisée. Petit bémol sur l'attente le week-end." },
  { name:"Ibrahima N.", rating:5, text:"Commande passée sur WhatsApp, livraison rapide et plats encore chauds. Je recommande LA ZIZA les yeux fermés." },
];
function loadReviews(){
  const stored = JSON.parse(localStorage.getItem("laziza_reviews") || "null");
  return stored || DEFAULT_REVIEWS;
}
function renderReviews(){
  const grid = document.getElementById("reviewGrid");
  const reviews = loadReviews().slice(-6).reverse();
  grid.innerHTML = reviews.map(r=>`
    <div class="review-card">
      <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
      <p>« ${r.text} »</p>
      <div class="review-who">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div><b>${r.name}</b><span>Client LA ZIZA</span></div>
      </div>
    </div>
  `).join("");
}

/* ================= FORMS ================= */
function setupOrderModeSwitch(){
  document.querySelectorAll('input[name="orderMode"]').forEach(r=>{
    r.addEventListener("change", ()=> Cart.render());
  });
}

function setupCheckout(){
  document.getElementById("checkoutForm").addEventListener("submit", (e)=>{
    e.preventDefault();
    if(Cart.items.length === 0) return;
    const fd = new FormData(e.target);
    const mode = fd.get("orderMode");
    const name = fd.get("custName");
    const phone = fd.get("custPhone");
    const address = mode === "livraison" ? fd.get("custAddress") : "";
    const note = fd.get("custNote") || "";
    const payment = fd.get("payMethod");

    let msg = `Bonjour LAZIZA, je souhaite passer une commande 🍔\n\n`;
    msg += Cart.items.map(i=>`• ${i.qty} x ${i.name} — ${fmtPrice(i.price*i.qty)}`).join("\n");
    msg += `\n\nSous-total : ${fmtPrice(Cart.subtotal())}`;
    if(mode === "livraison") msg += `\nFrais de livraison : ${fmtPrice(RESTAURANT.deliveryFee)}`;
    msg += `\nTotal : ${fmtPrice(Cart.subtotal() + (mode==="livraison"?RESTAURANT.deliveryFee:0))}`;
    msg += `\n\nMode : ${mode === "livraison" ? "Livraison" : "Retrait sur place"}`;
    if(address) msg += `\nAdresse : ${address}`;
    msg += `\nPaiement : ${payment}`;
    msg += `\nNom : ${name}\nTéléphone : ${phone}`;
    if(note) msg += `\nRemarque : ${note}`;

    window.open(waLink(msg), "_blank");
    showOrderConfirm();
    Cart.clear();
    e.target.reset();
    toggleCart(false);
  });
}

function showOrderConfirm(){
  document.getElementById("orderConfirmModal").classList.add("open");
}
function showReservationConfirm(){
  document.getElementById("reservationConfirmModal").classList.add("open");
}
function closeModal(el){
  document.getElementById(el).classList.remove("open");
}
window.closeModal = closeModal;

function setupReservationForm(){
  const form = document.getElementById("reservationForm");
  if(!form) return;
  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const date = fd.get("resDate"), time = fd.get("resTime"), guests = fd.get("resGuests");
    const name = fd.get("resName"), phone = fd.get("resPhone"), email = fd.get("resEmail") || "—";
    const note = fd.get("resNote") || "—";
    let msg = `Bonjour LAZIZA, je souhaite réserver une table 📅\n\n`;
    msg += `Date : ${date}\nHeure : ${time}\nNombre de personnes : ${guests}\nNom : ${name}\nTéléphone : ${phone}\nEmail : ${email}\nMessage : ${note}`;
    // stocke localement une trace de la réservation (démo — à remplacer par un appel API réel)
    const list = JSON.parse(localStorage.getItem("laziza_reservations")||"[]");
    list.push({date,time,guests,name,phone,email,note, status:"En attente", createdAt:new Date().toISOString()});
    localStorage.setItem("laziza_reservations", JSON.stringify(list));

    window.open(waLink(msg), "_blank");
    showReservationConfirm();
    form.reset();
  });
}

function setupContactForm(){
  const form = document.getElementById("contactForm");
  if(!form) return;
  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get("cName"), subject = fd.get("cSubject"), message = fd.get("cMessage");
    let msg = `Bonjour LAZIZA, je vous contacte depuis le site 📩\n\nNom : ${name}\nSujet : ${subject}\nMessage : ${message}`;
    window.open(waLink(msg), "_blank");
    document.getElementById("contactSuccess").classList.add("show");
    form.reset();
    setTimeout(()=> document.getElementById("contactSuccess").classList.remove("show"), 5000);
  });
}

function setupReviewForm(){
  const form = document.getElementById("reviewForm");
  if(!form) return;
  let rating = 5;
  const stars = document.querySelectorAll("#starPicker span");
  stars.forEach(s=>{
    s.onclick = ()=>{
      rating = parseInt(s.dataset.v);
      stars.forEach(st=> st.classList.toggle("active", parseInt(st.dataset.v) <= rating));
    };
  });
  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get("revName");
    const text = fd.get("revText");
    const reviews = loadReviews();
    reviews.push({ name, rating, text, pending:true });
    localStorage.setItem("laziza_reviews", JSON.stringify(reviews));
    renderReviews();
    showToast("Merci ! Votre avis a été envoyé et sera publié après validation.");
    form.reset();
    stars.forEach(st=>st.classList.remove("active"));
  });
}

/* ================= NAV / HEADER / CART DRAWER ================= */
function toggleCart(force){
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  const open = force !== undefined ? force : !drawer.classList.contains("open");
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
window.toggleCart = toggleCart;

function setupNav(){
  const burger = document.getElementById("burgerBtn");
  const nav = document.getElementById("mainNav");
  burger.onclick = ()=>{
    nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", nav.classList.contains("open"));
  };
  nav.querySelectorAll("a").forEach(a=> a.onclick = ()=> nav.classList.remove("open"));

  document.querySelectorAll(".js-cart-open").forEach(b=> b.onclick = ()=> toggleCart(true));
  document.getElementById("cartOverlay").onclick = ()=> toggleCart(false);
  document.getElementById("cartCloseBtn").onclick = ()=> toggleCart(false);

  // active link on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a, .mobile-nav a");
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(l=>{
          l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s=> obs.observe(s));
}

function fillDynamicText(){
  document.querySelectorAll(".js-phone").forEach(el=> el.textContent = RESTAURANT.phoneDisplay);
  document.querySelectorAll(".js-phone-intl").forEach(el=> el.textContent = RESTAURANT.phoneIntl);
  document.querySelectorAll(".js-tel-link").forEach(el=> el.href = `tel:+221778889858`);
  document.querySelectorAll(".js-wa-generic").forEach(el=> el.href = waLink("Bonjour LAZIZA, je souhaite obtenir des informations concernant vos services."));
  document.querySelectorAll(".js-wa-order").forEach(el=> el.href = waLink("Bonjour LAZIZA, je souhaite passer une commande."));
  document.querySelectorAll(".js-wa-reserve").forEach(el=> el.href = waLink("Bonjour LAZIZA, je souhaite réserver une table."));
  const zoneWrap = document.getElementById("deliveryZones");
  if(zoneWrap) zoneWrap.innerHTML = RESTAURANT.deliveryZones.map(z=>`<span class="delivery-zone-tag">${z}</span>`).join("");
}

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", ()=>{
  fillDynamicText();
  setupNav();
  initMenuControls();
  renderMenu();
  renderGalleryFilters();
  renderGallery();
  renderReviews();
  setupOrderModeSwitch();
  setupCheckout();
  setupReservationForm();
  setupContactForm();
  setupReviewForm();
  Cart.render();

  document.getElementById("lightboxClose").onclick = closeLightbox;
  document.getElementById("lightboxPrev").onclick = ()=> navLightbox(-1);
  document.getElementById("lightboxNext").onclick = ()=> navLightbox(1);
  document.getElementById("lightbox").addEventListener("click", (e)=>{ if(e.target.id === "lightbox") closeLightbox(); });
  document.addEventListener("keydown",(e)=>{
    if(!document.getElementById("lightbox").classList.contains("open")) return;
    if(e.key === "Escape") closeLightbox();
    if(e.key === "ArrowRight") navLightbox(1);
    if(e.key === "ArrowLeft") navLightbox(-1);
  });

  // Preloader-ish skeleton removal
  document.body.classList.add("loaded");
});
