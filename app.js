const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const products = [
  {
    id: "terra-pack",
    name: "Terra Travel Pack",
    category: "Travel",
    price: 128,
    rating: 4.8,
    image: "assets/terra-pack.png",
    description: "Weather-resistant carry system with a suspended laptop bay and quick-access side pockets.",
    specs: {
      Material: "Recycled ripstop nylon",
      Capacity: "28L",
      Warranty: "3 years",
    },
  },
  {
    id: "luma-lamp",
    name: "Luma Desk Lamp",
    category: "Home",
    price: 86,
    rating: 4.7,
    image: "assets/luma-lamp.png",
    description: "Dimmable task lamp with warm-to-cool light modes and a small footprint for focused spaces.",
    specs: {
      Material: "Aluminum and frosted glass",
      Power: "USB-C",
      Warranty: "2 years",
    },
  },
  {
    id: "aero-buds",
    name: "AeroBuds Pro",
    category: "Audio",
    price: 149,
    rating: 4.9,
    image: "assets/aero-buds.png",
    description: "Compact wireless earbuds with adaptive noise control and all-day charging case.",
    specs: {
      Battery: "30 hours with case",
      Driver: "11mm dynamic",
      Warranty: "2 years",
    },
  },
  {
    id: "pulse-watch",
    name: "Pulse Watch 6",
    category: "Wearables",
    price: 219,
    rating: 4.6,
    image: "assets/pulse-watch.png",
    description: "Health-first smartwatch with crisp outdoor display, recovery tracking, and long battery life.",
    specs: {
      Display: "AMOLED",
      Battery: "8 days",
      Warranty: "2 years",
    },
  },
  {
    id: "arc-chair",
    name: "Arc Studio Chair",
    category: "Home",
    price: 342,
    rating: 4.8,
    image: "assets/arc-chair.png",
    description: "Adjustable studio chair built for long creative sessions with breathable support zones.",
    specs: {
      Material: "Mesh, steel, molded foam",
      Load: "300 lb",
      Warranty: "5 years",
    },
  },
  {
    id: "focus-board",
    name: "FocusBoard Mini",
    category: "Productivity",
    price: 74,
    rating: 4.5,
    image: "assets/focus-board.png",
    description: "A compact mechanical keyboard with quiet switches, clean legends, and programmable layers.",
    specs: {
      Layout: "68 keys",
      Switches: "Silent tactile",
      Warranty: "1 year",
    },
  },
];

const categories = ["All", ...new Set(products.map((product) => product.category))];
const app = document.querySelector("#app");
const cartCount = document.querySelector("#cartCount");
const navLinks = document.querySelector("#navLinks");
const menuToggle = document.querySelector(".menu-toggle");

const getCart = () => JSON.parse(localStorage.getItem("nexacart-cart") || "{}");
const saveCart = (cart) => {
  localStorage.setItem("nexacart-cart", JSON.stringify(cart));
  updateCartCount();
};

const cartItems = () => {
  const cart = getCart();
  return Object.entries(cart)
    .map(([id, quantity]) => ({
      ...products.find((product) => product.id === id),
      quantity,
    }))
    .filter((item) => item.id);
};

const cartTotal = () => cartItems().reduce((total, item) => total + item.price * item.quantity, 0);

const setRoute = (path) => {
  if (location.hash !== `#${path}`) {
    location.hash = path;
  }
};

const addToCart = (id) => {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
};

const changeQuantity = (id, delta) => {
  const cart = getCart();
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if (cart[id] === 0) delete cart[id];
  saveCart(cart);
  render();
};

const updateCartCount = () => {
  const count = Object.values(getCart()).reduce((sum, quantity) => sum + quantity, 0);
  cartCount.textContent = count;
};

const setActiveNav = (path) => {
  document.querySelectorAll("[data-route]").forEach((link) => {
    const route = link.getAttribute("data-route");
    const active = route === path || (path.startsWith("/product") && route === "/catalog");
    link.classList.toggle("active", active);
  });
};

const pageTitle = (title, copy) => `
  <section class="page-title">
    <div class="section-inner">
      <span class="eyebrow">Production-ready capstone</span>
      <h1>${title}</h1>
      <p>${copy}</p>
    </div>
  </section>
`;

const renderProductCard = (product) => {
  const template = document.querySelector("#productCardTemplate");
  const card = template.content.firstElementChild.cloneNode(true);
  const mediaLink = card.querySelector(".product-media-link");
  const image = card.querySelector(".product-image");
  const badge = card.querySelector(".badge");
  const rating = card.querySelector(".rating");
  const heading = card.querySelector("h3");
  const copy = card.querySelector("p");
  const price = card.querySelector("strong");
  const button = card.querySelector("button");

  mediaLink.href = `#/product/${product.id}`;
  image.src = product.image;
  image.alt = product.name;
  badge.textContent = product.category;
  rating.textContent = `${product.rating} / 5`;
  heading.textContent = product.name;
  copy.textContent = product.description;
  price.textContent = money.format(product.price);
  button.addEventListener("click", () => addToCart(product.id));
  return card;
};

const mountProductGrid = (container, list) => {
  container.innerHTML = "";
  list.forEach((product) => container.append(renderProductCard(product)));
};

const renderHome = () => {
  app.innerHTML = `
    <section class="hero">
      <div class="section-inner">
        <span class="eyebrow">Full-stack deployment architecture</span>
        <h1>NexaCart</h1>
        <p>A polished ecommerce product catalog with modular screens, browser routing, cart persistence, checkout flow, optimized local assets, and deploy-ready structure.</p>
        <div class="hero-actions">
          <a class="button" href="#/catalog">Shop catalog</a>
          <a class="button-secondary" href="#/dashboard">View insights</a>
        </div>
      </div>
    </section>
    <section class="band white">
      <div class="section-inner">
        <div class="section-heading">
          <div>
            <h2>Architecture highlights</h2>
            <p>Everything is split into focused rendering functions, state helpers, route handlers, and reusable product card templates.</p>
          </div>
        </div>
        <div class="feature-grid">
          <article class="feature"><strong>Client routing</strong><p>Hash routes keep navigation fast and hosting-friendly.</p></article>
          <article class="feature"><strong>Persistent cart</strong><p>Local storage preserves cart state between visits.</p></article>
          <article class="feature"><strong>Optimized media</strong><p>Local compressed-style PNG assets, lazy loading, and preload hints.</p></article>
          <article class="feature"><strong>Deploy ready</strong><p>Static output works on Vercel, Netlify, Render, or any CDN.</p></article>
        </div>
      </div>
    </section>
    <section class="band">
      <div class="section-inner">
        <div class="section-heading">
          <div>
            <h2>Featured products</h2>
            <p>Curated catalog items with detail pages, category filtering, sorting, and add-to-cart actions.</p>
          </div>
          <a class="button-secondary" href="#/catalog">See all</a>
        </div>
        <div class="product-grid" id="featuredGrid"></div>
      </div>
    </section>
  `;
  mountProductGrid(document.querySelector("#featuredGrid"), products.slice(0, 3));
};

const renderCatalog = () => {
  app.innerHTML = `
    ${pageTitle("Product catalog", "Search, filter, sort, and inspect products without page reloads.")}
    <section class="band">
      <div class="section-inner">
        <div class="toolbar">
          <input id="searchInput" type="search" placeholder="Search products" aria-label="Search products" />
          <select id="categorySelect" aria-label="Filter by category">
            ${categories.map((category) => `<option value="${category}">${category}</option>`).join("")}
          </select>
          <select id="sortSelect" aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
        <div class="product-grid" id="catalogGrid"></div>
      </div>
    </section>
  `;

  const searchInput = document.querySelector("#searchInput");
  const categorySelect = document.querySelector("#categorySelect");
  const sortSelect = document.querySelector("#sortSelect");
  const grid = document.querySelector("#catalogGrid");

  const applyFilters = () => {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const sort = sortSelect.value;
    let list = products.filter((product) => {
      const matchesQuery = `${product.name} ${product.description}`.toLowerCase().includes(query);
      const matchesCategory = category === "All" || product.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sort === "price-asc") list = list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list = list.sort((a, b) => b.rating - a.rating);

    mountProductGrid(grid, list);
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state"><h2>No products found</h2><p>Try changing the search or category filter.</p></div>`;
    }
  };

  [searchInput, categorySelect, sortSelect].forEach((control) => control.addEventListener("input", applyFilters));
  applyFilters();
};

const renderProductDetail = (id) => {
  const product = products.find((item) => item.id === id);
  if (!product) {
    setRoute("/catalog");
    return;
  }

  app.innerHTML = `
    <section class="band white">
      <div class="section-inner detail-layout">
        <img class="detail-image" src="${product.image}" alt="${product.name}" width="960" height="690" />
        <aside class="detail-panel">
          <span class="badge">${product.category}</span>
          <h1>${product.name}</h1>
          <p>${product.description}</p>
          <ul class="spec-list">
            ${Object.entries(product.specs)
              .map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`)
              .join("")}
          </ul>
          <div class="product-card-footer">
            <strong class="price">${money.format(product.price)}</strong>
            <span class="rating">${product.rating} / 5</span>
          </div>
          <div class="action-row">
            <button class="button" id="detailAddButton" type="button">Add to cart</button>
            <a class="button-secondary" href="#/catalog">Back to catalog</a>
          </div>
        </aside>
      </div>
    </section>
  `;
  document.querySelector("#detailAddButton").addEventListener("click", () => addToCart(product.id));
};

const renderCart = () => {
  const items = cartItems();
  if (!items.length) {
    app.innerHTML = `
      ${pageTitle("Shopping cart", "Your selected products will appear here.")}
      <section class="band"><div class="section-inner empty-state"><h2>Your cart is empty</h2><p>Build a cart from the catalog and return here to review it.</p><div class="action-row"><a class="button" href="#/catalog">Browse catalog</a></div></div></section>
    `;
    return;
  }

  const subtotal = cartTotal();
  const shipping = subtotal > 250 ? 0 : 18;
  const total = subtotal + shipping;

  app.innerHTML = `
    ${pageTitle("Shopping cart", "Review quantities, remove items, and continue to checkout.")}
    <section class="band">
      <div class="section-inner cart-layout">
        <div class="cart-list">
          ${items
            .map(
              (item) => `
                <article class="cart-line">
                  <img src="${item.image}" alt="${item.name}" width="188" height="152" loading="lazy" />
                  <div class="cart-line-info">
                    <h3>${item.name}</h3>
                    <p>${item.category} - ${money.format(item.price)}</p>
                  </div>
                  <div class="qty-controls" aria-label="Quantity for ${item.name}">
                    <button data-qty="${item.id}" data-delta="-1" type="button">-</button>
                    <strong>${item.quantity}</strong>
                    <button data-qty="${item.id}" data-delta="1" type="button">+</button>
                  </div>
                  <strong>${money.format(item.price * item.quantity)}</strong>
                </article>
              `,
            )
            .join("")}
        </div>
        <aside class="summary-box">
          <h2>Order summary</h2>
          <div class="checkout-row"><span>Subtotal</span><strong>${money.format(subtotal)}</strong></div>
          <div class="checkout-row"><span>Shipping</span><strong>${shipping === 0 ? "Free" : money.format(shipping)}</strong></div>
          <div class="checkout-row total"><span>Total</span><strong>${money.format(total)}</strong></div>
          <div class="action-row">
            <a class="button" href="#/checkout">Checkout</a>
            <button class="danger-button" id="clearCart" type="button">Clear cart</button>
          </div>
        </aside>
      </div>
    </section>
  `;

  document.querySelectorAll("[data-qty]").forEach((button) => {
    button.addEventListener("click", () => changeQuantity(button.dataset.qty, Number(button.dataset.delta)));
  });
  document.querySelector("#clearCart").addEventListener("click", () => {
    saveCart({});
    renderCart();
  });
};

const renderCheckout = () => {
  const subtotal = cartTotal();
  if (!subtotal) {
    setRoute("/cart");
    return;
  }

  const shipping = subtotal > 250 ? 0 : 18;
  app.innerHTML = `
    ${pageTitle("Checkout", "A complete frontend checkout flow for demo orders.")}
    <section class="band">
      <div class="section-inner checkout-grid">
        <form class="panel checkout-form" id="checkoutForm">
          <h2>Shipping details</h2>
          <div class="form-grid">
            <div class="form-field"><label for="name">Full name</label><input id="name" required autocomplete="name" /></div>
            <div class="form-field"><label for="email">Email</label><input id="email" required type="email" autocomplete="email" /></div>
          </div>
          <div class="form-field"><label for="address">Address</label><input id="address" required autocomplete="street-address" /></div>
          <div class="form-grid">
            <div class="form-field"><label for="city">City</label><input id="city" required autocomplete="address-level2" /></div>
            <div class="form-field"><label for="zip">ZIP</label><input id="zip" required autocomplete="postal-code" /></div>
          </div>
          <button class="button" type="submit">Place demo order</button>
          <div id="checkoutToast" aria-live="polite"></div>
        </form>
        <aside class="summary-box">
          <h2>Payment summary</h2>
          <div class="checkout-row"><span>Subtotal</span><strong>${money.format(subtotal)}</strong></div>
          <div class="checkout-row"><span>Shipping</span><strong>${shipping === 0 ? "Free" : money.format(shipping)}</strong></div>
          <div class="checkout-row total"><span>Total</span><strong>${money.format(subtotal + shipping)}</strong></div>
        </aside>
      </div>
    </section>
  `;

  document.querySelector("#checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    saveCart({});
    document.querySelector("#checkoutToast").innerHTML =
      '<div class="toast">Demo order placed. Cart has been cleared.</div>';
    updateCartCount();
  });
};

const renderDashboard = () => {
  const revenue = products.reduce((sum, product) => sum + product.price * Math.round(product.rating), 0);
  const categoryCounts = categories
    .filter((category) => category !== "All")
    .map((category) => ({
      category,
      count: products.filter((product) => product.category === category).length,
    }));
  const maxCount = Math.max(...categoryCounts.map((item) => item.count));

  app.innerHTML = `
    ${pageTitle("Catalog insights", "A management view that demonstrates dashboard-style rendering and reusable data.")}
    <section class="band">
      <div class="section-inner insight-grid">
        <article class="panel">
          <h2>Store snapshot</h2>
          <p>Realtime-style metrics derived from the same product data used across the customer catalog.</p>
          <div class="stat-grid">
            <div class="stat"><span>Products</span><strong>${products.length}</strong></div>
            <div class="stat"><span>Avg rating</span><strong>${(products.reduce((sum, product) => sum + product.rating, 0) / products.length).toFixed(1)}</strong></div>
            <div class="stat"><span>Modeled revenue</span><strong>${money.format(revenue)}</strong></div>
          </div>
        </article>
        <article class="panel">
          <h2>Category mix</h2>
          <div class="bar-list">
            ${categoryCounts
              .map(
                (item) => `
                  <div class="bar-row">
                    <strong>${item.category}</strong>
                    <div class="bar-track"><div class="bar-fill" style="width:${(item.count / maxCount) * 100}%"></div></div>
                    <span>${item.count}</span>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>
      </div>
    </section>
  `;
};

const render = () => {
  const path = location.hash.replace("#", "") || "/";
  setActiveNav(path);
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");

  if (path === "/") renderHome();
  else if (path === "/catalog") renderCatalog();
  else if (path.startsWith("/product/")) renderProductDetail(path.split("/").pop());
  else if (path === "/cart") renderCart();
  else if (path === "/checkout") renderCheckout();
  else if (path === "/dashboard") renderDashboard();
  else setRoute("/");

  app.focus({ preventScroll: true });
  updateCartCount();
};

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("hashchange", render);
window.addEventListener("storage", updateCartCount);
render();
