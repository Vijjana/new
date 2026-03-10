// 🌸 ShopEase — Soft Pink & Violet Edition

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Product Data ----------
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    img: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    img: "https://m.media-amazon.com/images/I/61ftG19NACL._AC_SL1500_.jpg"
  },
  {
    id: 3,
    name: "Stylish Backpack",
    price: 1499,
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: 4,
    name: "Sneakers",
    price: 2999,
    img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/394371/02/fnd/IND/fmt/png/Smashic-Comfort-Casual-Sneakers"
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 1799,
    img: "https://i5.walmartimages.com/asr/cdaaab64-5ea7-4d8f-969f-cff666244723.ff62693361b001ebbaf41145d23c0f13.jpeg"
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: 999,
    img: "https://cdn.mcc-jo.com/media/iW1CnRaSiGnkKgoaaLxhif0idSnqeUttXzR8tzrL.webp"
  }
];

  // ---------- Selectors ----------
  const productList = document.getElementById("product-list");
  const cartCountEl = document.getElementById("cart-count");
  const shopNow = document.getElementById("shop-now");

  // ---------- Local Storage Setup ----------
  const CART_KEY = "shopease_cart_v1";
  let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function updateCartBadge() {
    const totalQty = cart.reduce((s, i) => s + (i.qty || 1), 0);
    cartCountEl.textContent = totalQty;
  }

  // ---------- Product Card ----------
  function buildCard(p) {
    const el = document.createElement("div");
    el.className = "product";
    el.innerHTML = `
      <div class="media">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
      </div>
      <div class="info">
        <h3>${p.name}</h3>
        <div class="price">₹${p.price}</div>
        <button class="btn-add" data-id="${p.id}">Add to Cart</button>
      </div>
    `;
    el.querySelector(".btn-add").addEventListener("click", () => {
      addToCart(p.id);
      microPulse(el);
      showTinyToast(`${p.name} added`);
    });
    return el;
  }

  // ---------- Render ----------
  function renderProducts() {
    productList.innerHTML = "";
    products.forEach((p, idx) => {
      const card = buildCard(p);
      card.style.opacity = 0;
      card.style.transform = "translateY(14px)";
      productList.appendChild(card);
      setTimeout(() => {
        card.style.transition = "opacity .5s ease, transform .6s";
        card.style.opacity = 1;
        card.style.transform = "none";
      }, 100 * idx);
    });
  }

  // ---------- Add to Cart ----------
  function addToCart(id) {
    const product = products.find((x) => x.id === id);
    if (!product) return;
    const found = cart.find((i) => i.id === id);
    if (found) found.qty += 1;
    else cart.push({ ...product, qty: 1 });
    saveCart();
  }

  // ---------- Micro Animation ----------
  function microPulse(cardEl) {
    cardEl.animate(
      [
        { boxShadow: "0 0 0 rgba(0,0,0,0)" },
        { boxShadow: "0 0 20px rgba(186,85,211,0.3)" },
        { boxShadow: "0 0 0 rgba(0,0,0,0)" },
      ],
      { duration: 450 }
    );
  }

  // ---------- Toast ----------
  let toastTimer;
  function showTinyToast(text) {
    clearTimeout(toastTimer);
    let t = document.getElementById("tiny-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tiny-toast";
      Object.assign(t.style, {
        position: "fixed",
        right: "18px",
        bottom: "22px",
        padding: "10px 16px",
        background:
          "linear-gradient(90deg, var(--pink-2), var(--violet-1))",
        color: "#fff",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(111,63,245,0.15)",
        fontWeight: 600,
        transition: "opacity .4s ease",
        zIndex: 9999,
      });
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.style.opacity = "1";
    toastTimer = setTimeout(() => (t.style.opacity = "0"), 1200);
  }

  // ---------- Utilities ----------
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])
    );
  }

  // ---------- Init ----------
  renderProducts();
  updateCartBadge();

  shopNow?.addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});
// === ShopEase Animations ===

// Fade-in on scroll effect
const faders = document.querySelectorAll(".product-section, .product");

const appearOptions = { threshold: 0.2 };
const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = "1";
    entry.target.style.transform = "translateY(0)";
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  fader.style.opacity = "0";
  fader.style.transform = "translateY(50px)";
  appearOnScroll.observe(fader);
});
// ===== Scroll Animation Script =====
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach(el => observer.observe(el));
});
