const samples = [
  {
    id: "dream-archive",
    title: "Dream Archive Vol. 02",
    subtitle: "Speculative poetry and image-led fragments",
    price: 12,
    pages: 5,
    accent: ["#7c6cff", "#ff7ad9"],
    badge: "Featured",
    format: "PDF + EPUB",
    theme: "Nebula",
    description:
      "A lush five-page sample that feels like a mini magazine drop for collectors and poetry readers.",
    pagesData: [
      {
        heading: "Front Matter",
        theme: "Nebula",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere, sapien a laoreet ultrices, augue est tristique justo, at luctus magna elit sed quam. Vivamus mollis tellus nec erat placerat, sed gravida tellus blandit.",
      },
      {
        heading: "Opening Poem",
        theme: "Starlight",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer elementum, nibh nec volutpat aliquet, lorem ex tincidunt odio, sed ultricies libero nulla sed tellus. Cras ac lectus quis odio faucibus finibus.",
      },
      {
        heading: "Interlude",
        theme: "Pulse",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet pulvinar sem. Morbi feugiat mi vitae quam tristique, nec vulputate arcu gravida. Etiam accumsan nisi sed felis iaculis.",
      },
      {
        heading: "Closing Note",
        theme: "Glow",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam posuere, libero nec facilisis cursus, eros justo aliquet lorem, eget vestibulum sem purus in lorem. Fusce non massa sed risus feugiat suscipit.",
      },
      {
        heading: "Afterword",
        theme: "Aurora",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque viverra velit a porta hendrerit. Suspendisse at semper dolor, a consequat sem. Ut vel ornare nunc.",
      },
    ],
  },
  {
    id: "small-press-guide",
    title: "The Small Press Guide",
    subtitle: "A practical handbook for first-time publishers",
    price: 18,
    pages: 4,
    accent: ["#3cf2c4", "#7c6cff"],
    badge: "Best seller",
    format: "Digital download",
    theme: "Blueprint",
    description:
      "A four-page sample that reads like a polished indie publishing starter kit.",
    pagesData: [
      {
        heading: "Introduction",
        theme: "Blueprint",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc luctus turpis at dui tempus, vitae commodo urna elementum. Duis aliquet, ipsum ut tempus mattis, massa leo sollicitudin neque, eu vulputate leo lectus quis ipsum.",
      },
      {
        heading: "Publishing Basics",
        theme: "Workflow",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse a lectus sed ex tempus semper. Phasellus ut metus id ex rhoncus blandit. Donec vehicula tincidunt tortor, ac volutpat mi commodo non.",
      },
      {
        heading: "Launch Checklist",
        theme: "Checklist",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent et ultricies lacus. Sed nec ex id sem sollicitudin accumsan. Vestibulum feugiat faucibus risus, a tincidunt dui gravida eget.",
      },
      {
        heading: "Next Steps",
        theme: "Signal",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vulputate, purus at accumsan fringilla, nunc ligula lobortis tellus, non pharetra arcu nulla eu massa. Integer elementum finibus mauris, nec ullamcorper magna.",
      },
    ],
  },
  {
    id: "ink-and-echo",
    title: "Ink & Echo",
    subtitle: "An experimental essay pack with strong visual rhythm",
    price: 15,
    pages: 3,
    accent: ["#ffb84d", "#ff7ad9"],
    badge: "New",
    format: "Printable PDF",
    theme: "Sunset",
    description:
      "A three-page sample that balances editorial energy with minimalist layout.",
    pagesData: [
      {
        heading: "Essay Opening",
        theme: "Sunset",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut lectus ac mauris bibendum bibendum. Aliquam vitae sem et velit dictum cursus. Nulla facilisi.",
      },
      {
        heading: "Main Argument",
        theme: "Pulse",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam elementum ante magna, vitae hendrerit purus bibendum at. In et justo vel mauris pretium ultricies. Phasellus gravida risus in mi tincidunt, id tincidunt neque sollicitudin.",
      },
      {
        heading: "Coda",
        theme: "Echo",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse commodo, odio eu pellentesque volutpat, arcu mauris porta tellus, sit amet tristique erat risus vel augue.",
      },
    ],
  },
  {
    id: "field-notes",
    title: "Field Notes Journal",
    subtitle: "A five-page reflective notebook for long-form readers",
    price: 10,
    pages: 2,
    accent: ["#6ee7ff", "#3cf2c4"],
    badge: "Entry",
    format: "PDF sample",
    theme: "Field",
    description:
      "A compact two-page sample with a tactile, document-like feel for journals and notebooks.",
    pagesData: [
      {
        heading: "Cover Spread",
        theme: "Field",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis tristique ipsum, nec fringilla arcu vestibulum at. Vivamus tincidunt porta magna, in volutpat tortor tristique a.",
      },
      {
        heading: "Reflections",
        theme: "Notebook",
        text:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac libero a dui porttitor tincidunt. Morbi interdum risus ac enim aliquet, et viverra lectus facilisis.",
      },
    ],
  },
];

const cart = new Map();
let currentSample = samples[0];
let currentPageIndex = 0;

const catalogGrid = document.getElementById("catalog-grid");
const cartButton = document.getElementById("cart-button");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const checkoutButton = document.getElementById("checkout-button");
const checkoutModal = document.getElementById("checkout-modal");
const closeCheckout = document.getElementById("close-checkout");
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");
const previewModal = document.getElementById("preview-modal");
const closePreview = document.getElementById("close-preview");
const previewTitle = document.getElementById("preview-title");
const previewLabel = document.getElementById("preview-label");
const previewPrice = document.getElementById("preview-price");
const previewPages = document.getElementById("preview-pages");
const previewAddToCart = document.getElementById("preview-add-to-cart");
const pageTabs = document.getElementById("page-tabs");
const pageNumber = document.getElementById("page-number");
const pageTheme = document.getElementById("page-theme");
const pageHeading = document.getElementById("page-heading");
const pageText = document.getElementById("page-text");
const toast = document.getElementById("toast");
const openFeatured = document.getElementById("open-featured");

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function openLayer(layer) {
  layer.classList.add("open");
  layer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}

function closeLayer(layer) {
  layer.classList.remove("open");
  layer.setAttribute("aria-hidden", "true");
  if (![cartDrawer, previewModal, checkoutModal].some((item) => item.classList.contains("open"))) {
    overlay.hidden = true;
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function setCartItem(sampleId, quantityDelta = 1) {
  const existing = cart.get(sampleId) || { sample: samples.find((item) => item.id === sampleId), quantity: 0 };
  existing.quantity += quantityDelta;
  if (existing.quantity <= 0) {
    cart.delete(sampleId);
  } else {
    cart.set(sampleId, existing);
  }
  renderCart();
}

function cartTotals() {
  const items = [...cart.values()];
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.sample.price * item.quantity, 0);
  return { count, subtotal, items };
}

function renderCatalog() {
  catalogGrid.innerHTML = samples
    .map(
      (sample) => `
        <article class="catalog-card">
          <div class="cover" style="--cover-gradient: linear-gradient(135deg, ${sample.accent[0]}, ${sample.accent[1]});">
            <div class="badge-row">
              <span class="badge">${sample.badge}</span>
              <span class="badge">${sample.pages} pages</span>
            </div>
            <h3>${sample.title}</h3>
          </div>
          <div class="card-body">
            <p>${sample.description}</p>
            <div class="card-meta">
              <span>${sample.subtitle}</span>
              <span>${sample.format}</span>
            </div>
            <div class="card-price">
              <strong>${formatPrice(sample.price)}</strong>
              <span>${sample.theme}</span>
            </div>
            <div class="preview-links">
              <button class="secondary-button" data-preview="${sample.id}">Preview</button>
              <button class="primary-button" data-buy="${sample.id}">Add to cart</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  catalogGrid.querySelectorAll("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => openPreview(button.dataset.preview));
  });

  catalogGrid.querySelectorAll("[data-buy]").forEach((button) => {
    button.addEventListener("click", () => {
      setCartItem(button.dataset.buy, 1);
      showToast(`${samples.find((sample) => sample.id === button.dataset.buy).title} added to cart.`);
    });
  });
}

function renderPageTabs(sample) {
  pageTabs.innerHTML = sample.pagesData
    .map(
      (page, index) => `
        <button class="${index === currentPageIndex ? "active" : ""}" data-page="${index}">
          Page ${index + 1}
        </button>
      `
    )
    .join("");

  pageTabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      currentPageIndex = Number(button.dataset.page);
      updatePageViewer(sample);
      renderPageTabs(sample);
    });
  });
}

function updatePageViewer(sample) {
  const page = sample.pagesData[currentPageIndex];
  pageNumber.textContent = `Page ${currentPageIndex + 1}`;
  pageTheme.textContent = page.theme;
  pageHeading.textContent = page.heading;
  pageText.textContent = page.text;
}

function openPreview(sampleId) {
  currentSample = samples.find((sample) => sample.id === sampleId) || samples[0];
  currentPageIndex = 0;
  previewTitle.textContent = currentSample.title;
  previewLabel.textContent = currentSample.subtitle;
  previewPrice.textContent = formatPrice(currentSample.price);
  previewPages.textContent = `${currentSample.pages} sample pages`;
  previewAddToCart.textContent = `Add ${currentSample.title}`;
  renderPageTabs(currentSample);
  updatePageViewer(currentSample);
  openLayer(previewModal);
}

function renderCart() {
  const { count, subtotal, items } = cartTotals();
  cartCount.textContent = count;
  cartSubtotal.textContent = formatPrice(subtotal);

  cartItems.innerHTML = items.length
    ? items
        .map(
          ({ sample, quantity }) => `
            <div class="cart-item">
              <div>
                <strong>${sample.title}</strong>
                <p>${quantity} × ${formatPrice(sample.price)}</p>
              </div>
              <button class="ghost-button" data-remove="${sample.id}">Remove</button>
            </div>
          `
        )
        .join("")
    : `<p class="fine-print">Your cart is empty. Add a sample to begin checkout.</p>`;

  checkoutItems.innerHTML = items.length
    ? items
        .map(
          ({ sample, quantity }) => `
            <div class="checkout-item">
              <div>
                <strong>${sample.title}</strong>
                <p>${quantity} copy${quantity > 1 ? "ies" : ""} • ${sample.format}</p>
              </div>
              <strong>${formatPrice(sample.price * quantity)}</strong>
            </div>
          `
        )
        .join("")
    : `<p class="fine-print">Select at least one sample to continue.</p>`;

  checkoutTotal.textContent = formatPrice(subtotal);

  cartItems.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      setCartItem(button.dataset.remove, -1);
      showToast("Item removed from cart.");
    });
  });
}

cartButton.addEventListener("click", () => openLayer(cartDrawer));
closeCart.addEventListener("click", () => closeLayer(cartDrawer));
checkoutButton.addEventListener("click", () => {
  if (cart.size === 0) {
    showToast("Add a sample before checkout.");
    return;
  }
  openLayer(checkoutModal);
});
closeCheckout.addEventListener("click", () => closeLayer(checkoutModal));
closePreview.addEventListener("click", () => closeLayer(previewModal));
overlay.addEventListener("click", () => {
  closeLayer(cartDrawer);
  closeLayer(previewModal);
  closeLayer(checkoutModal);
});

previewAddToCart.addEventListener("click", () => {
  setCartItem(currentSample.id, 1);
  showToast(`${currentSample.title} added to cart.`);
});

openFeatured.addEventListener("click", () => openPreview("dream-archive"));

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Purchase complete. Delivery email queued.");
  cart.clear();
  renderCart();
  closeLayer(checkoutModal);
  closeLayer(cartDrawer);
  checkoutForm.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLayer(cartDrawer);
    closeLayer(previewModal);
    closeLayer(checkoutModal);
  }
});

// Background animation
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let hue = 0;
const orbs = Array.from({ length: 10 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  r: 120 + Math.random() * 180,
  vx: (Math.random() - 0.5) * 0.00035,
  vy: (Math.random() - 0.5) * 0.00035,
  offset: index * 36,
}));

function resize() {
  width = canvas.width = window.innerWidth * window.devicePixelRatio;
  height = canvas.height = window.innerHeight * window.devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
}

function draw() {
  hue = (hue + 0.12) % 360;
  document.documentElement.style.setProperty("--accent", `hsl(${(hue + 200) % 360} 92% 70%)`);

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const gradient = ctx.createLinearGradient(0, 0, window.innerWidth, window.innerHeight);
  gradient.addColorStop(0, `hsla(${hue}, 80%, 58%, 0.22)`);
  gradient.addColorStop(0.5, `hsla(${(hue + 120) % 360}, 80%, 55%, 0.12)`);
  gradient.addColorStop(1, `hsla(${(hue + 240) % 360}, 90%, 58%, 0.2)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

  orbs.forEach((orb, index) => {
    orb.x += orb.vx;
    orb.y += orb.vy;
    if (orb.x < -0.2) orb.x = 1.2;
    if (orb.x > 1.2) orb.x = -0.2;
    if (orb.y < -0.2) orb.y = 1.2;
    if (orb.y > 1.2) orb.y = -0.2;

    const x = orb.x * window.innerWidth;
    const y = orb.y * window.innerHeight;
    const pulse = Math.sin((performance.now() / 1500) + index + orb.offset) * 0.5 + 0.5;
    const size = orb.r * (0.85 + pulse * 0.35);
    const orbGradient = ctx.createRadialGradient(x, y, size * 0.1, x, y, size);
    orbGradient.addColorStop(0, `hsla(${(hue + orb.offset) % 360}, 95%, 68%, 0.42)`);
    orbGradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = orbGradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();

renderCatalog();
renderCart();
openPreview("dream-archive");
