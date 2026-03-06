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

// ====== Load Data on Page Load ======
function loadDataFromStorage() {
  const storedUser = localStorage.getItem("currentUser")
  if (storedUser) {
    currentUser = JSON.parse(storedUser)
  }

  const storedCart = localStorage.getItem("cart")
  if (storedCart) cart = JSON.parse(storedCart)

  const storedFavorites = localStorage.getItem("favorites")
  if (storedFavorites) favorites = JSON.parse(storedFavorites)
}

// ====== Update User Info Display ======
function updateUserInfo() {
  const userInfoDiv = document.getElementById("userInfo")
  if (userInfoDiv) {
    if (currentUser) {
      userInfoDiv.innerHTML = `<span class="text-dark"><strong>Welcome ${currentUser.firstName}</strong></span>`
    } else {
      userInfoDiv.innerHTML = ""
    }
  }
}

// ====== Handle Logout on Any Page ======
function setupLogoutButton() {
  const logoutBtn = document.getElementById("logoutBtn")
  if (logoutBtn) {
    if (currentUser) {
      logoutBtn.style.display = "inline-block"
      logoutBtn.addEventListener("click", () => {
        currentUser = null
        localStorage.removeItem("currentUser")
        cart = []
        favorites = []
        localStorage.removeItem("cart")
        localStorage.removeItem("favorites")
        alert("Logged out successfully")
        window.location.href = "./index.html"
      })
    } else {
      logoutBtn.style.display = "none"
    }
  }
}

// ====== Initialize Shared Elements ======
document.addEventListener("DOMContentLoaded", () => {
  loadDataFromStorage()
  updateUserInfo()
  setupLogoutButton()
})
