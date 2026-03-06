// ====== Product Data ======
const products = [
  {
    id: 1,
    name: "iPhone 17",
    category: "Electronics",
    price: 1200.0,
    image: "./images/iphone17.jpg",
  },
  {
    id: 2,
    name: "Classic T-Shirt",
    category: "Fashion",
    price: 45.5,
    image: "./images/tshirt.jpg",
  },
  {
    id: 3,
    name: "Hand Mixer",
    category: "Kitchen",
    price: 85.0,
    image: "./images/hand-mixer.jpg",
  },
  {
    id: 4,
    name: "Magic Puzzle",
    category: "Toys",
    price: 15.99,
    image: "./images/magic-puzzle.jpg",
  },
  {
    id: 5,
    name: "Helicopter",
    category: "Toys",
    price: 29.99,
    image: "./images/helicopter.jpg",
  },
  {
    id: 6,
    name: "Running Shoes",
    category: "Fashion",
    price: 89.99,
    image: "./images/Running-Shoe.jpg",
  },
  {
    id: 7,
    name: "Headphones",
    category: "Electronics",
    price: 50.0,
    image: "./images/headphone.jpg",
  },
  {
    id: 8,
    name: "Air Fryer",
    category: "Kitchen",
    price: 89.99,
    image: "./images/Air-Fryer.jpg",
  },
  {
    id: 9,
    name: "Smart Watch",
    category: "Electronics",
    price: 49.0,
    image: "./images/smart-watch.jpg",
  },
];

// ====== Storage Variables ======
let currentUser = null
let cart = []
let favorites = []
let searchType = "name"
let filteredProducts = [...products]

// ====== Initialize App ======
function initApp() {
  // Load current user from Local Storage
  const storedUser = localStorage.getItem("currentUser")
  if (storedUser) {
    currentUser = JSON.parse(storedUser)
    updateUIForLoggedIn()
  }

  // Load cart and favorites
  const storedCart = localStorage.getItem("cart")
  const storedFavorites = localStorage.getItem("favorites")

  if (storedCart) cart = JSON.parse(storedCart)
  if (storedFavorites) favorites = JSON.parse(storedFavorites)

  // Display products
  displayProducts()
  updateCartCount()
  updateFavoritesCount()

  // Attach event listeners
  attachEventListeners()
}

// ====== Display Products ======
function displayProducts() {
  const container = document.getElementById("productsContainer")
  container.innerHTML = ""

  products.forEach((product) => {
    const isFavorite = favorites.includes(product.id)
    const productCard = document.createElement("div")
    productCard.className = "col text-center"
    productCard.innerHTML = `
      <div class="card h-100 shadow-sm border-0">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" />
        <div class="card-body">
          <span class="badge bg-secondary mb-2 small fw-normal">${product.category}</span>
          <h5 class="card-title h6">${product.name}</h5>
          <p class="card-text fw-bold text-success">$${product.price.toFixed(2)}</p>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-primary flex-grow-1 add-to-cart-btn" data-product-id="${product.id}" ${!currentUser ? "disabled" : ""}>
              Add to Cart
            </button>
            <button class="btn btn-outline-danger shadow-none favorite-btn ${isFavorite ? "active" : ""}" data-product-id="${product.id}" ${!currentUser ? "disabled" : ""}>
              <i class="bi ${isFavorite ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
          </div>
        </div>
      </div>
    `
    container.appendChild(productCard)
  })
}

// ====== Update UI for Logged In User ======
function updateUIForLoggedIn() {
  if (currentUser) {
    document.getElementById("loginBtnHeader").style.display = "none"
    document.getElementById("signupBtnHeader").style.display = "none"
    document.getElementById("logoutBtn").style.display = "inline-block"
    document.getElementById("cartBtn").style.display = "inline-block"
    document.getElementById("favoritesBtn").style.display = "inline-block"

    document.getElementById("userInfo").innerHTML =
      `<span class="text-dark"><strong>Welcome ${currentUser.firstName}</strong></span>`
  } else {
    document.getElementById("loginBtnHeader").style.display = "inline-block"
    document.getElementById("signupBtnHeader").style.display = "inline-block"
    document.getElementById("logoutBtn").style.display = "none"
    document.getElementById("cartBtn").style.display = "none"
    document.getElementById("favoritesBtn").style.display = "none"

    document.getElementById("userInfo").innerHTML = ""
  }
}

// ====== Attach Event Listeners ======
function attachEventListeners() {
  // Logout button
  document.getElementById("logoutBtn").addEventListener("click", handleLogout)

  // Search form
  const searchForm = document.getElementById("searchForm")
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault()
      handleSearch()
    })
  }

  // Add to cart buttons
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart-btn")) {
      const productId = parseInt(e.target.dataset.productId)
      addToCart(productId)
    }
  })

  // Favorite buttons
  document.addEventListener("click", (e) => {
    if (e.target.closest(".favorite-btn")) {
      const productId = parseInt(
        e.target.closest(".favorite-btn").dataset.productId,
      )
      toggleFavorite(productId)
    }
  })
}

// ====== Handle Logout ======
function handleLogout() {
  currentUser = null
  localStorage.removeItem("currentUser")
  cart = []
  favorites = []
  localStorage.removeItem("cart")
  localStorage.removeItem("favorites")

  // Reset search
  if (document.getElementById("searchInput")) {
    document.getElementById("searchInput").value = ""
  }
  filteredProducts = [...products]

  updateUIForLoggedIn()
  displayProducts()
  updateCartCount()
  updateFavoritesCount()

  alert("Logged out successfully")
}

// ====== Add to Cart ======
function addToCart(productId) {
  if (!currentUser) {
    alert("Please login first")
    return
  }

  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ ...product, quantity: 1 })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()
  alert(`${product.name} added to cart`)
}

// ====== Toggle Favorite ======
function toggleFavorite(productId) {
  if (!currentUser) {
    alert("Please login first")
    return
  }

  const index = favorites.indexOf(productId)

  if (index > -1) {
    favorites.splice(index, 1)
  } else {
    favorites.push(productId)
  }

  localStorage.setItem("favorites", JSON.stringify(favorites))
  updateFavoritesCount()
  // Display filtered or all products based on current search
  if (filteredProducts.length < products.length) {
    displayFilteredProducts()
  } else {
    displayProducts()
  }
}

// ====== Update Cart Count ======
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  document.getElementById("cartCount").textContent = count
}

// ====== Update Favorites Count ======
function updateFavoritesCount() {
  document.getElementById("favoritesCount").textContent = favorites.length
}

// ====== Search Functions ======
function setSearchType(type) {
  searchType = type
  const btn = document.getElementById("searchTypeBtn")
  if (type === "name") {
    btn.textContent = "Product Name"
  } else {
    btn.textContent = "Category"
  }
  document.getElementById("searchInput").focus()
}

function handleSearch() {
  const searchTerm = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase()

  if (!searchTerm) {
    alert("Please enter a search term")
    return
  }

  if (searchType === "name") {
    filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm),
    )
  } else if (searchType === "category") {
    filteredProducts = products.filter((product) =>
      product.category.toLowerCase().includes(searchTerm),
    )
  }

  if (filteredProducts.length === 0) {
    alert("No products found")
    filteredProducts = [...products]
    return
  }

  displayFilteredProducts()
}

function displayFilteredProducts() {
  const container = document.getElementById("productsContainer")
  container.innerHTML = ""

  filteredProducts.forEach((product) => {
    const isFavorite = favorites.includes(product.id)
    const productCard = document.createElement("div")
    productCard.className = "col text-center"
    productCard.innerHTML = `
      <div class="card h-100 shadow-sm border-0">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" />
        <div class="card-body">
          <span class="badge bg-secondary mb-2 small fw-normal">${product.category}</span>
          <h5 class="card-title h6">${product.name}</h5>
          <p class="card-text fw-bold text-success">$${product.price.toFixed(2)}</p>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-primary flex-grow-1 add-to-cart-btn" data-product-id="${product.id}" ${!currentUser ? "disabled" : ""}>
              Add to Cart
            </button>
            <button class="btn btn-outline-danger shadow-none favorite-btn ${isFavorite ? "active" : ""}" data-product-id="${product.id}" ${!currentUser ? "disabled" : ""}>
              <i class="bi ${isFavorite ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
          </div>
        </div>
      </div>
    `
    container.appendChild(productCard)
  })
}

function clearSearch() {
  document.getElementById("searchInput").value = ""
  filteredProducts = [...products]
  displayProducts()
}

// ====== Start App on Page Load ======
document.addEventListener("DOMContentLoaded", initApp)
