const WHATSAPP_NUMBER = "+2347074254466"; // Replace with your real WhatsApp number
const BRAND_NAME = "Aurex Wines & Liquors Store"; // Replace with your real brand name

const cart = JSON.parse(localStorage.getItem("aurex-cart") || "[]");

const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCart");
const checkoutWhatsAppBtn = document.getElementById("checkoutWhatsApp");
const contactWhatsAppBtn = document.getElementById("contactWhatsApp");

function formatCurrency(value) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}

function saveCart() {
  localStorage.setItem("aurex-cart", JSON.stringify(cart));
}

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("show");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCartPanel() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("show");
  cartPanel.setAttribute("aria-hidden", "true");
}

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  renderCart();
  openCart();
}

function updateQuantity(id, delta) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeItem(id);
    return;
  }
  saveCart();
  renderCart();
}

function removeItem(id) {
  const index = cart.findIndex((item) => item.id === id);
  if (index > -1) cart.splice(index, 1);
  saveCart();
  renderCart();
}

function getCartTotals() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  return { count, total };
}

function renderCart() {
  const { count, total } = getCartTotals();
  cartCount.textContent = count;
  cartTotal.textContent = formatCurrency(total);

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div>
        <h4>${item.name}</h4>
        <p>${formatCurrency(item.price)} each</p>
        <div class="qty-controls">
          <button class="qty-btn" data-action="decrease" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
        </div>
        <button class="remove-item" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
      <strong>${formatCurrency(item.quantity * item.price)}</strong>
    </div>
  `).join("");
}

function sendCartToWhatsApp() {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  const { total } = getCartTotals();
  const lines = [
    `Hello ${BRAND_NAME},`,
    "",
    "I would like to place an order for the following items:",
    "",
    ...cart.map((item, index) => `${index + 1}. ${item.name} — Qty: ${item.quantity} — ${formatCurrency(item.quantity * item.price)}`),
    "",
    `Total: ${formatCurrency(total)}`,
    "",
    "Please confirm availability and delivery details."
  ];

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${+2347074254466}?text=${message}`, "_blank");
}

function sendDirectWhatsAppMessage() {
  const message = encodeURIComponent(`Hello ${BRAND_NAME}, I would like to make an enquiry about your premium collection.`);
  window.open(`https://wa.me/${+2347074254466}?text=${message}`, "_blank");
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card");
    addToCart({
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
    });
  });
});

cartItems.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  const id = event.target.dataset.id;
  if (!action || !id) return;
  if (action === "increase") updateQuantity(id, 1);
  if (action === "decrease") updateQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
cartOverlay.addEventListener("click", closeCartPanel);

clearCartBtn.addEventListener("click", () => {
  cart.length = 0;
  saveCart();
  renderCart();
});

checkoutWhatsAppBtn.addEventListener("click", sendCartToWhatsApp);
contactWhatsAppBtn.addEventListener("click", sendDirectWhatsAppMessage);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const glow = document.querySelector(".cursor-glow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

renderCart();
