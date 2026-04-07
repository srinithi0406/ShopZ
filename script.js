/* ===================== SHOPZ HOME FEATURES ===================== */

/* Hamburger Menu */
const menu = document.querySelector(".nav-links");
const menuItems = document.querySelectorAll(".menuItem");
const hamburger = document.querySelector(".hamburger");
const closeIcon = document.querySelector(".closeIcon");
const menuIcon = document.querySelector(".menuIcon");

function toggleMenu() {
  if (!menu) return;

  if (menu.classList.contains("showMenu")) {
    menu.classList.remove("showMenu");
    if (closeIcon) closeIcon.style.display = "none";
    if (menuIcon) menuIcon.style.display = "block";
  } else {
    menu.classList.add("showMenu");
    if (closeIcon) closeIcon.style.display = "block";
    if (menuIcon) menuIcon.style.display = "none";
  }
}

if (hamburger) {
  hamburger.addEventListener("click", toggleMenu);
}

menuItems.forEach(function (menuItem) {
  menuItem.addEventListener("click", toggleMenu);
});


/* FAQs */
let answers = document.querySelectorAll('.accordion');
answers.forEach((event) => {
  event.addEventListener("click", () => {
    const icon = event.querySelector('.toggle-icon');

    if (event.classList.contains("active")) {
      event.classList.remove('active');
      if (icon) icon.textContent = "+";
    } else {
      event.classList.add("active");
      if (icon) icon.textContent = "-";
    }
  });
});


/* Feedback Form */
const form = document.querySelector('.form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Thank you for your feedback!");
    e.target.reset();
  });
}


/* Back To Top */
let mybtn = document.getElementById('scrollbuttonid');

window.addEventListener('scroll', () => {
  if (!mybtn) return;

  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybtn.style.display = 'flex';
  } else {
    mybtn.style.display = 'none';
  }
});


/* Toggle Theme */
const toggle = document.getElementById('darkModeToggle');

if (toggle) {
  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
    }
  });
}


/* ===================== PRODUCTS + CART LOGIC ===================== */

const products = [
  {
    id: 1,
    title: "Men's casual coat",
    price: 799,
    image: "./images/boy1.jpg",
    category: "Men",
    description: "A stylish and warm coat perfect for winter outings.",
    rating: 4.8
  },
  {
    id: 2,
    title: "Women's Yellow Kurti",
    price: 599,
    image: "./images/girl1.jpg",
    category: "Women",
    description: "Bright yellow cotton kurti suitable for festive and casual wear.",
    rating: 4.5
  },
  {
    id: 3,
    title: "Men's Kurta",
    price: 1299,
    image: "./images/kurta.jpeg",
    category: "Men",
    description: "Traditional silk kurta for ethnic events and ceremonies.",
    rating: 4.0
  },
  {
    id: 4,
    title: "Rayban Sunglasses",
    price: 6999,
    image: "./images/sunglass.jpg",
    category: "Accessories",
    description: "A stylish and cool sunglasses perfect for outings.",
    rating: 5.0
  },
  {
    id: 5,
    title: "Women's White Kurti",
    price: 899,
    image: "./images/girl3.jpg",
    category: "Women",
    description: "Bright white cotton kurti suitable for festive and casual wear.",
    rating: 4.5
  },
  {
    id: 6,
    title: "Sneakers",
    price: 2500,
    image: "./images/sneakers.jpeg",
    category: "Accessories",
    description: "A stylish and comfortable sneaker perfect for all occasions.",
    rating: 4.7
  },
  {
    id: 7,
    title: "Men's Suit",
    price: 2999,
    image: "./images/suit.jpg",
    category: "Men",
    description: "A stylish and formal coat perfect for outings.",
    rating: 4.8
  },
  {
    id: 8,
    title: "Earrings",
    price: 399,
    image: "./images/earring.jpg",
    category: "Accessories",
    description: "A modern and stylish earring perfect for all outings.",
    rating: 4.5
  },
  {
    id: 9,
    title: "Girl's denim jean",
    price: 799,
    image: "./images/denim.jpeg",
    category: "Women",
    description: "A comfortable and modern denim jean for girls.",
    rating: 4.5
  },
  {
    id: 10,
    title: "Fastrack wrist watch",
    price: 4999,
    image: "./images/watch1.jpg",
    category: "Accessories",
    description: "A stylish and attractive watch which is everyone's choice.",
    rating: 5.0
  }
];


/* Render Products (ONLY if products page exists) */
const container = document.getElementById("productGrid");

function render(productsList) {
  if (!container) return;

  container.innerHTML = "";

  productsList.forEach(product => {
    const card = document.createElement("div");
    card.classList.add('card');

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}"/>
      <h3>${product.title}</h3>
      <p class="price">₹${product.price}</p>
      <p>${product.category}</p>
      <button class="btn add-to-cart-btn">Add to Cart</button>
    `;

    container.appendChild(card);

    const addBtn = card.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', () => addToCart(product));
  });
}

if (container) {
  render(products);
}


/* Filters */
const searchInput = document.getElementById("searchInput");
const filterbtns = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sortSelect");
const clearBtn = document.getElementById("clearBtn");

let currentCategory = "All";
let currentSearch = "";

function applyFilters() {
  let filtered = products;

  if (currentCategory !== "All") {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  if (currentSearch.trim() !== "") {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(currentSearch.toLowerCase())
    );
  }

  if (sortSelect) {
    const sortValue = sortSelect.value;

    if (sortValue === "low-high") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortValue === "high-low") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }
  }

  render(filtered);
}

if (searchInput) {
  searchInput.addEventListener('input', () => {
    currentSearch = searchInput.value;
    applyFilters();
  });
}

filterbtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterbtns.forEach(button => button.classList.remove("active"));
    btn.classList.add("active");

    currentCategory = btn.dataset.category;
    applyFilters();
  });
});

if (sortSelect) {
  sortSelect.addEventListener("change", applyFilters);
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    currentCategory = "All";
    currentSearch = "";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "default";

    filterbtns.forEach(button => button.classList.remove("active"));
    render(products);
  });
}


/* ===================== CART ===================== */

const cartContainer = document.querySelector(".cart-container");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.querySelector(".cart-total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product) {
  const item = cart.find(p => p.id === product.id);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  Swal.fire({
    title: "Added to Cart",
    text: `${product.title} added successfully!`,
    icon: "success",
  });

  updateCart();
}

function decQty(id) {
  const item = cart.find(p => p.id === id);

  if (item && item.quantity > 1) {
    item.quantity -= 1;
  } else {
    cart = cart.filter(item => item.id !== id);
  }

  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  if (!cartContainer) return;

  cartContainer.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  cart.forEach(item => {
    const itemCart = document.createElement("div");
    itemCart.classList.add('cart-item');

    itemCart.innerHTML = `
      <span class="item-title">${item.title} (x${item.quantity})</span>
      <button class="qty-btn" onclick="decQty(${item.id})">-</button>
      <button class="remove-btn" onclick="removeItem(${item.id})">X</button>
    `;

    cartContainer.appendChild(itemCart);

    total += item.price * item.quantity;
    itemCount += item.quantity;
  });

  if (cartCount) cartCount.innerText = `( ${itemCount} )`;
  if (cartTotal) cartTotal.innerText = `Total : ₹${total}`;

  localStorage.setItem("cart", JSON.stringify(cart));
}

updateCart();


/* ===================== SCROLL ANIMATION ===================== */

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".card").forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});