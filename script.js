const WHATSAPP_NUMBER = "260975868663";

// Replace each image path with your own photograph. Keep the filename or update it here.
const menuItems = [
  {name:"Vegetable Samosas",category:"Starters & Platters",price:"K13",description:"Crispy pastry filled with a savoury vegetable filling.",image:"images/menu/vegetable-samosas.jpg",keywords:"starter snack samosa vegetarian"},
  {name:"Chicken Samosas",category:"Starters & Platters",price:"K13",description:"Golden samosas with a savoury chicken filling.",image:"images/menu/chicken-samosas.jpg",keywords:"starter snack chicken samosa"},
  {name:"Beef Samosas",category:"Starters & Platters",price:"K13",description:"Crisp pastry parcels with a savoury beef filling.",image:"images/menu/beef-samosas.jpg",keywords:"starter snack beef samosa"},
  {name:"Mini Pizza",category:"Starters & Platters",price:"K35",description:"A small pizza with a golden crust and tasty toppings.",image:"images/menu/mini-pizza.jpg",keywords:"pizza starter"},
  {name:"Sausage Rolls",category:"Starters & Platters",price:"K30",description:"Golden pastry rolls with a savoury sausage filling.",image:"images/menu/sausage-rolls.jpg",keywords:"pastry sausage snack"},
  {name:"Vegetable Spring Rolls",category:"Starters & Platters",price:"K30",description:"Crispy rolls filled with vegetables.",image:"images/menu/vegetable-spring-rolls.jpg",keywords:"vegetarian spring roll starter"},
  {name:"Chicken Pieces",category:"Starters & Platters",price:"K85",description:"A platter of chicken pieces, prepared for sharing.",image:"images/menu/chicken-pieces.jpg",keywords:"chicken platter starter"},
  {name:"Chips",category:"Starters & Platters",price:"K55",description:"Hot, golden chips served fresh.",image:"images/menu/chips.jpg",keywords:"fries chips potatoes side"},
  {name:"Chicken Nshima with Vegetables",category:"Nshima Meals",price:"K95",description:"Nshima served with chicken and vegetables.",image:"images/menu/chicken-nshima-vegetables.jpg",keywords:"zambian traditional chicken nshima vegetables"},
  {name:"T-Bone Nshima with Vegetables",category:"Nshima Meals",price:"K150",description:"Nshima and vegetables served with a T-bone steak.",image:"images/menu/tbone-nshima-vegetables.jpg",keywords:"t bone steak nshima vegetables beef"},
  {name:"Fish Nshima with Vegetables",category:"Nshima Meals",price:"K150",description:"Nshima and vegetables served with fish.",image:"images/menu/fish-nshima-vegetables.jpg",keywords:"fish nshima vegetables"},
  {name:"Village Chicken, Nshima & Vegetables",category:"Nshima Meals",price:"K150",description:"A hearty serving of village chicken with nshima and vegetables.",image:"images/menu/village-chicken-nshima.jpg",keywords:"village chicken traditional zambian nshima"},
  {name:"Nshima with Broiler Chicken",category:"Nshima Meals",price:"K95",description:"Nshima served with broiler chicken.",image:"images/menu/broiler-chicken-nshima.jpg",keywords:"chicken nshima broiler"},
  {name:"Visashi Nshima",category:"Nshima Meals",price:"K75",description:"Nshima served with visashi, a local leafy vegetable dish.",image:"images/menu/visashi-nshima.jpg",keywords:"visashi vegetables nshima local traditional"},
  {name:"Beans Nshima",category:"Nshima Meals",price:"K75",description:"A comforting serving of beans with nshima.",image:"images/menu/beans-nshima.jpg",keywords:"beans nshima vegetarian traditional"},
  {name:"T-Bone with Chips & Salad",category:"Meals with Chips/Other",price:"K150",description:"T-bone steak served with chips and salad.",image:"images/menu/tbone-chips-salad.jpg",keywords:"t bone steak chips salad beef"},
  {name:"Fish with Chips & Salad",category:"Meals with Chips/Other",price:"K150",description:"Fish served with chips and salad.",image:"images/menu/fish-chips-salad.jpg",keywords:"fish chips salad"},
  {name:"Chicken Schnitzel with Chips & Salad",category:"Meals with Chips/Other",price:"K150",description:"Crispy chicken schnitzel served with chips and salad.",image:"images/menu/chicken-schnitzel.jpg",keywords:"chicken schnitzel chips salad"},
  {name:"Chicken & Chips with Salad",category:"Meals with Chips/Other",price:"K130",description:"Chicken and golden chips with a fresh salad.",image:"images/menu/chicken-chips-salad.jpg",keywords:"chicken chips salad"},
  {name:"Beef Burger",category:"Meals with Chips/Other",price:"K150",description:"A beef burger served with classic accompaniments.",image:"images/menu/beef-burger.jpg",keywords:"beef burger"},
  {name:"Vegetable Burger",category:"Meals with Chips/Other",price:"K150",description:"A vegetable burger with fresh toppings.",image:"images/menu/vegetable-burger.jpg",keywords:"vegetable veggie burger vegetarian"},
  {name:"Chicken Curry",category:"Meals with Chips/Other",price:"K150",description:"A warmly spiced chicken curry.",image:"images/menu/chicken-curry.jpg",keywords:"chicken curry"},
  {name:"Vegetable Curry",category:"Meals with Chips/Other",price:"K150",description:"A flavourful curry made with vegetables.",image:"images/menu/vegetable-curry.jpg",keywords:"vegetable curry vegetarian"},
  {name:"Chicken Shawarma",category:"Meals with Chips/Other",price:"K130",description:"Chicken shawarma wrapped and ready to enjoy.",image:"images/menu/chicken-shawarma.jpg",keywords:"chicken shawarma wrap"},
  {name:"Vegetable Quiche with Salad",category:"Meals with Chips/Other",price:"K150",description:"Vegetable quiche served with salad.",image:"images/menu/vegetable-quiche.jpg",keywords:"vegetable quiche salad vegetarian"},
  {name:"Cake of the Day",category:"Desserts",price:"Price on request",description:"Ask us which cake is available today.",image:"images/menu/cake-of-the-day.jpg",keywords:"cake dessert sweet"},
  {name:"Pancake with Honey",category:"Desserts",price:"Price on request",description:"Pancake served with honey. Ask us for today's availability.",image:"images/menu/pancake-honey.jpg",keywords:"pancake honey dessert breakfast"}
];

const menuGrid = document.getElementById("menuGrid");
const menuSearch = document.getElementById("menuSearch");
const categoryFilter = document.getElementById("categoryFilter");
const menuCount = document.getElementById("menuCount");

function makeOrderLink(item) {
  const message = `Hello Dorphil Restaurant & TakeAway! I would like to order: ${item.name}. Listed price: ${item.price}. Please confirm availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderMenu() {
  if (!menuGrid || !menuSearch || !categoryFilter) return;
  const query = menuSearch.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const filtered = menuItems.filter(item => {
    const matchesCategory = category === "all" || item.category === category;
    const searchable = `${item.name} ${item.description} ${item.category} ${item.keywords || ""}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  if (menuCount) menuCount.textContent = `Showing ${filtered.length} of ${menuItems.length} menu items`;
  if (!filtered.length) {
    menuGrid.innerHTML = '<div class="no-results">No dishes match your search. Try another name or choose a different category.</div>';
    return;
  }
  menuGrid.innerHTML = filtered.map(item => `
    <article class="menu-item reveal">
      <div class="menu-item-image"><img src="${item.image}" alt="Replace with a photograph of ${item.name}" loading="lazy"><span class="image-filename">${item.image}</span></div>
      <div class="menu-item-body"><span class="badge">${item.category}</span><h3>${item.name}</h3><p>${item.description}</p><strong class="menu-price">${item.price}</strong>
        <a class="btn btn-primary" href="${makeOrderLink(item)}" target="_blank" rel="noopener">Order on WhatsApp ↗</a>
      </div>
    </article>`).join("");
  observeReveals(menuGrid.querySelectorAll(".reveal"));
}

let revealObserver;
function observeReveals(elements) {
  elements.forEach(el => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("show"); return; }
    if (revealObserver) revealObserver.observe(el); else el.classList.add("show");
  });
}
function initRevealAnimations() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("show")); return;
  }
  revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("show"); revealObserver.unobserve(entry.target); }
  }), {threshold:0.08, rootMargin:"0px 0px 40px 0px"});
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

document.querySelectorAll(".service-link").forEach(link => {
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Dorphil Restaurant & TakeAway! I would like to enquire about: " + link.dataset.service + ".")}`;
  link.target = "_blank"; link.rel = "noopener";
});

const contactForm = document.getElementById("contactForm");
if (contactForm) contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();
  if (!name || !phone || !message) return;
  const text = `Hello Dorphil Restaurant & TakeAway!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => { if (nav) nav.classList.toggle("scrolled", window.scrollY > 20); }, {passive:true});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
if (menuSearch) menuSearch.addEventListener("input", renderMenu);
if (categoryFilter) categoryFilter.addEventListener("change", renderMenu);
initRevealAnimations();
renderMenu();
