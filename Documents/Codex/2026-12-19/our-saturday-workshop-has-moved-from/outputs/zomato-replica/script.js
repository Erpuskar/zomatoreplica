// Sample data. Add restaurants here to expand the project.
const restaurants = [
  { id: 1, name: "The Pizza Hearth", city: "New Delhi", cuisine: "Pizza, Italian", image: "pizza", rating: 4.7, price: 650, time: "25–35 min", veg: true },
  { id: 2, name: "Burger District", city: "New Delhi", cuisine: "Burgers, American", image: "burger", rating: 4.5, price: 500, time: "20–30 min", veg: false },
  { id: 3, name: "Spice Garden", city: "New Delhi", cuisine: "Biryani, North Indian", image: "biryani", rating: 4.6, price: 700, time: "30–40 min", veg: false },
  { id: 4, name: "Dosa Corner", city: "New Delhi", cuisine: "Dosa, South Indian", image: "dosa", rating: 4.4, price: 350, time: "20–25 min", veg: true },
  { id: 5, name: "Green Bowl", city: "New Delhi", cuisine: "Salads, Healthy", image: "salad", rating: 4.3, price: 480, time: "20–30 min", veg: true },
  { id: 6, name: "Pasta House", city: "New Delhi", cuisine: "Pasta, Italian", image: "pasta", rating: 4.6, price: 580, time: "25–35 min", veg: true },
  { id: 7, name: "Harbour Pizza", city: "Mumbai", cuisine: "Pizza, Italian", image: "pizza", rating: 4.5, price: 600, time: "25–35 min", veg: true },
  { id: 8, name: "Bombay Spice", city: "Mumbai", cuisine: "Biryani, Indian", image: "biryani", rating: 4.7, price: 680, time: "30–40 min", veg: false },
  { id: 9, name: "Coast Burger", city: "Mumbai", cuisine: "Burgers, American", image: "burger", rating: 4.2, price: 450, time: "20–30 min", veg: false },
  { id: 10, name: "Garden Dosa", city: "Bengaluru", cuisine: "Dosa, South Indian", image: "dosa", rating: 4.8, price: 320, time: "15–25 min", veg: true },
  { id: 11, name: "Garden Pizza", city: "Bengaluru", cuisine: "Pizza, Italian", image: "pizza", rating: 4.4, price: 620, time: "25–35 min", veg: true },
  { id: 12, name: "Bengaluru Biryani", city: "Bengaluru", cuisine: "Biryani, Indian", image: "biryani", rating: 4.6, price: 650, time: "30–40 min", veg: false }
];
const cuisines = [
  { name: "Pizza", image: "pizza" },
  { name: "Burgers", image: "burger" },
  { name: "Biryani", image: "biryani" },
  { name: "Dosa", image: "dosa" }
];
const menuNames = {
  pizza: ["Margherita Pizza", "Farmhouse Pizza", "Cheese Pizza"],
  burger: ["Classic Burger", "Double Burger", "Crispy Burger"],
  biryani: ["House Biryani", "Spiced Biryani", "Special Biryani"],
  dosa: ["Masala Dosa", "Plain Dosa", "Set Dosa"],
  salad: ["Garden Salad", "Grain Bowl", "Fresh Greens"],
  pasta: ["Pesto Pasta", "Tomato Pasta", "Creamy Pasta"]
};
const $ = selector => document.querySelector(selector);
function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
}
let saved = readStore("zomato-demo-saved", []);
let basket = readStore("zomato-demo-basket", {});
if (!Array.isArray(saved)) saved = [];
if (!basket || typeof basket !== "object" || Array.isArray(basket)) basket = {};
let filter = "All";
let savedView = false;
let toastTimer;
const modal = $("#modal");
const money = amount => "₹" + amount;
function notify(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2200);
}
function updateCounts() {
  $("#savedCount").textContent = saved.length;
  $("#cartCount").textContent = Object.values(basket).reduce((sum, item) => sum + item.qty, 0);
}
function renderCuisines() {
  $("#cuisines").innerHTML = cuisines.map(c => `
    <button class="cuisine-card" data-cuisine="${c.name}" aria-label="Show ${c.name} restaurants">
      <img src="assets/${c.image}.jpg" alt=""><span>${c.name}</span>
    </button>`).join("");
}
function renderRestaurants() {
  const city = $("#city").value;
  const query = $("#query").value.trim().toLowerCase();
  let list = restaurants.filter(r => savedView ? saved.includes(r.id) : r.city === city);
  if (query) list = list.filter(r => (r.name + " " + r.cuisine).toLowerCase().includes(query));
  if (filter === "Top rated") list = list.filter(r => r.rating >= 4.5);
  if (filter === "Vegetarian") list = list.filter(r => r.veg);
  if ($("#sort").value === "rating") list.sort((a, b) => b.rating - a.rating);
  if ($("#sort").value === "price") list.sort((a, b) => a.price - b.price);
  $("#restaurantTitle").textContent = savedView ? "Saved restaurants" : "Restaurants in " + city;
  $("#resultInfo").textContent = list.length + (list.length === 1 ? " restaurant" : " restaurants") + " found";
  $("#exploreNav").classList.toggle("active", !savedView);
  $("#savedNav").classList.toggle("active", savedView);
  document.querySelectorAll("[data-filter]").forEach(b => {
    b.classList.toggle("selected", b.dataset.filter === filter);
    b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
  });
  $("#restaurants").innerHTML = list.length ? list.map(r => `
    <article class="restaurant-card">
      <div class="restaurant-image">
        <img src="assets/${r.image}.jpg" alt="${r.cuisine.split(",")[0]} food" loading="lazy">
        <button class="save ${saved.includes(r.id) ? "is-saved" : ""}" data-save="${r.id}" aria-label="${saved.includes(r.id) ? "Remove from saved" : "Save"} ${r.name}" aria-pressed="${saved.includes(r.id)}">${saved.includes(r.id) ? "♥" : "♡"}</button>
        <span class="badge">${r.veg ? "Veg options" : "Local favorite"}</span>
      </div>
      <div class="card-body">
        <div class="card-title"><h3>${r.name}</h3><span class="rating">★ ${r.rating.toFixed(1)}</span></div>
        <p class="cuisine-text">${r.cuisine}</p>
        <div class="card-meta"><span>${money(r.price)} for two</span><span>${r.time}</span></div>
        <button class="menu-button" data-menu="${r.id}">View menu</button>
      </div>
    </article>`).join("") : '<p class="empty">No restaurants found. Try another search or filter, or save a restaurant first.</p>';
  updateCounts();
}
function resetFilters() {
  filter = "All";
  $("#query").value = "";
  $("#sort").value = "default";
}
function goToRestaurants() {
  $(".restaurants-section").scrollIntoView({ behavior: "smooth", block: "start" });
}
function showDialog(html) {
  $("#modalBody").innerHTML = html;
  if (!modal.open) modal.showModal();
}
function showMenu(id) {
  const r = restaurants.find(item => item.id === id);
  if (!r) return;
  showDialog(`<p class="eyebrow"><span></span> SAMPLE MENU</p><h2>${r.name}</h2>
    <p class="cuisine-text">Choose an item to add to your basket.</p>
    ${menuNames[r.image].map((name, index) => {
      const price = Math.round(r.price / 2 + index * 40);
      return `<div class="modal-row"><div><strong>${name}</strong><small>${money(price)}</small></div>
        <button class="small-button" data-add="${r.id}:${index}">Add</button></div>`;
    }).join("")}
    <button class="primary modal-action" data-open-basket>View basket</button>`);
}
function addItem(key) {
  const [id, index] = key.split(":").map(Number);
  const r = restaurants.find(item => item.id === id);
  if (!r || !menuNames[r.image][index]) return;
  if (!basket[key]) basket[key] = { name: menuNames[r.image][index], restaurant: r.name, price: Math.round(r.price / 2 + index * 40), qty: 0 };
  basket[key].qty++;
  writeStore("zomato-demo-basket", basket);
  updateCounts();
  notify("Added to basket");
}
function showBasket() {
  const entries = Object.entries(basket);
  const total = entries.reduce((sum, [, item]) => sum + item.price * item.qty, 0);
  showDialog(`<p class="eyebrow"><span></span> YOUR ORDER</p><h2>Basket</h2>
    ${entries.length ? entries.map(([key, item]) => `<div class="modal-row">
      <div><strong>${item.name}</strong><small>${item.restaurant} · ${money(item.price * item.qty)}</small></div>
      <div><button class="small-button" data-change="${key}" data-step="-1" aria-label="Remove one">−</button>
      <strong> ${item.qty} </strong><button class="small-button" data-change="${key}" data-step="1" aria-label="Add one">+</button></div>
    </div>`).join("") + `<div class="modal-row"><strong>Total</strong><strong>${money(total)}</strong></div>
      <button class="primary modal-action" data-checkout>Place demo order</button>` : '<p class="empty">Your basket is empty. Open a restaurant menu to add food.</p>'}
    <p class="cuisine-text" style="margin-top:14px">This is a student demo. No payment or real order is made.</p>`);
}
$("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  savedView = false;
  filter = "All";
  renderRestaurants();
  goToRestaurants();
});
$("#city").addEventListener("change", () => { savedView = false; resetFilters(); renderRestaurants(); });
$("#sort").addEventListener("change", renderRestaurants);
$("#exploreNav").addEventListener("click", () => {
  savedView = false; resetFilters(); renderRestaurants(); window.scrollTo({ top: 0, behavior: "smooth" });
});
$("#savedNav").addEventListener("click", () => {
  savedView = true; resetFilters(); renderRestaurants(); goToRestaurants();
});
$("#cartNav").addEventListener("click", showBasket);
$("#closeModal").addEventListener("click", () => modal.close());
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.cuisine) {
    savedView = false; resetFilters(); $("#query").value = d.cuisine; renderRestaurants(); goToRestaurants();
  } else if (d.filter) {
    filter = d.filter; renderRestaurants();
  } else if (d.save) {
    const id = Number(d.save);
    saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    writeStore("zomato-demo-saved", saved); renderRestaurants();
    notify(saved.includes(id) ? "Restaurant saved" : "Removed from saved");
  } else if (d.menu) showMenu(Number(d.menu));
  else if (d.add) addItem(d.add);
  else if (d.openBasket !== undefined) showBasket();
  else if (d.change) {
    if (!basket[d.change]) return;
    basket[d.change].qty += Number(d.step);
    if (basket[d.change].qty <= 0) delete basket[d.change];
    writeStore("zomato-demo-basket", basket); updateCounts(); showBasket();
  } else if (d.checkout !== undefined) {
    basket = {}; writeStore("zomato-demo-basket", basket); updateCounts();
    showDialog('<p class="eyebrow"><span></span> DEMO COMPLETE</p><h2>Order placed!</h2><p>Your sample order has been cleared from the basket.</p><button class="primary modal-action" id="doneOrder">Done</button>');
    $("#doneOrder").addEventListener("click", () => modal.close());
  }
});
renderCuisines();
renderRestaurants();
