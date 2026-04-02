// Product Data
const products = [
  {
    id: 1,
    name: "Decorative Belmati",
    category: "decor",
    price: 129,
    description: "Modern sculptural piece for any room",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Ccircle cx='100' cy='100' r='50' fill='%23c9a87c'/%3E%3C/svg%3E",
  },
  {
    id: 2,
    name: "Rugs",
    category: "textiles",
    price: 299,
    description: "Handwoven textured rugs",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Crect x='20' y='20' width='160' height='160' fill='%23d4a574' opacity='0.7'/%3E%3C/svg%3E",
  },
  {
    id: 3,
    name: "Modern Pillows",
    category: "textiles",
    price: 89,
    description: "Contemporary design pillows",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Crect x='30' y='50' width='140' height='100' rx='10' fill='%23c9a87c'/%3E%3C/svg%3E",
  },
  {
    id: 4,
    name: "Wooden Dresser",
    category: "furniture",
    price: 599,
    description: "Premium wooden storage furniture",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Crect x='30' y='40' width='140' height='130' fill='%238b7355'/%3E%3Ccircle cx='65' cy='80' r='8' fill='%23c9a87c'/%3E%3Ccircle cx='135' cy='80' r='8' fill='%23c9a87c'/%3E%3C/svg%3E",
  },
  {
    id: 5,
    name: "Minimalist Vase",
    category: "decor",
    price: 159,
    description: "Contemporary ceramic vase",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Cpath d='M80 40 L70 100 L70 160 L130 160 L130 100 L120 40 Z' fill='%23c9a87c'/%3E%3C/svg%3E",
  },
  {
    id: 6,
    name: "Table Lamp",
    category: "furniture",
    price: 249,
    description: "Modern ambient lighting solution",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Cellipse cx='100' cy='80' rx='40' ry='35' fill='%23c9a87c'/%3E%3Crect x='95' y='115' width='10' height='35' fill='%23333'/%3E%3Crect x='70' y='150' width='60' height='8' fill='%23333'/%3E%3C/svg%3E",
  },
  {
    id: 7,
    name: "Wall Art",
    category: "decor",
    price: 189,
    description: "Abstract wall hanging art",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Crect x='40' y='40' width='120' height='120' fill='%23e8d4c4'/%3E%3Ccircle cx='100' cy='100' r='30' fill='%23c9a87c'/%3E%3C/svg%3E",
  },
  {
    id: 8,
    name: "Fabric Chair",
    category: "furniture",
    price: 449,
    description: "Comfortable upholstered seating",
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f5f5f0' width='200' height='200'/%3E%3Crect x='50' y='50' width='100' height='80' rx='10' fill='%23c9a87c'/%3E%3Crect x='60' y='130' width='20' height='30' fill='%23333'/%3E%3Crect x='120' y='130' width='20' height='30' fill='%23333'/%3E%3C/svg%3E",
  },
]

// Cart Management
let cart = JSON.parse(localStorage.getItem("cart")) || []

// DOM Elements
const cartToggle = document.getElementById("cartToggle")
const cartSidebar = document.getElementById("cartSidebar")
const cartOverlay = document.getElementById("cartOverlay")
const closeCart = document.getElementById("closeCart")
const cartCount = document.getElementById("cartCount")
const productsGrid = document.getElementById("productsGrid")
const filterButtons = document.querySelectorAll(".filter-btn")
const checkoutBtn = document.getElementById("checkoutBtn")
const checkoutModal = document.getElementById("checkoutModal")
const closeCheckout = document.getElementById("closeCheckout")
const checkoutForm = document.getElementById("checkoutForm")
const successModal = document.getElementById("successModal")
const continueShoppingBtn = document.getElementById("continueShoppingBtn")

let currentFilter = "all"

// Initialize
function init() {
  renderProducts("all")
  setupEventListeners()
  updateCart()
}

// Render Products
function renderProducts(filter) {
  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter)

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Add to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.push({ ...product, quantity: 1 })
  }

  saveCart()
  updateCart()
  openCart()
}

// Update Cart Display
function updateCart() {
  const cartItems = document.getElementById("cartItems")
  const cartTotal = document.getElementById("cartTotal")

  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>'
    cartTotal.textContent = "$0.00"
    checkoutBtn.disabled = true
    return
  }

  checkoutBtn.disabled = false

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `,
    )
    .join("")

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  cartTotal.textContent = `$${total.toFixed(2)}`
}

// Update Quantity
function updateQuantity(productId, change) {
  const item = cart.find((i) => i.id === productId)
  if (item) {
    item.quantity += change
    if (item.quantity <= 0) {
      removeFromCart(productId)
    } else {
      saveCart()
      updateCart()
    }
  }
}

// Remove from Cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId)
  saveCart()
  updateCart()
}

// Save Cart to LocalStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
}

// Setup Event Listeners
function setupEventListeners() {
  cartToggle.addEventListener("click", openCart)
  closeCart.addEventListener("click", closeCartSidebar)
  cartOverlay.addEventListener("click", closeCartSidebar)

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")
      currentFilter = btn.dataset.filter
      renderProducts(currentFilter)
    })
  })

  checkoutBtn.addEventListener("click", openCheckout)
  closeCheckout.addEventListener("click", closeCheckoutModal)
  checkoutForm.addEventListener("submit", handleCheckout)
  continueShoppingBtn.addEventListener("click", () => {
    successModal.classList.remove("active")
    cart = []
    saveCart()
    updateCart()
  })
}

// Cart Sidebar Functions
function openCart() {
  cartSidebar.classList.add("active")
  cartOverlay.classList.add("active")
}

function closeCartSidebar() {
  cartSidebar.classList.remove("active")
  cartOverlay.classList.remove("active")
}

// Checkout Functions
function openCheckout() {
  closeCartSidebar()
  checkoutModal.classList.add("active")
}

function closeCheckoutModal() {
  checkoutModal.classList.remove("active")
}

function handleCheckout(e) {
  e.preventDefault()

  // Simple form validation
  const formData = new FormData(checkoutForm)

  // In a real app, you would send this to a server
  console.log("Order placed:", {
    customer: {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value,
    },
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  })

  closeCheckoutModal()
  successModal.classList.add("active")
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", init)
