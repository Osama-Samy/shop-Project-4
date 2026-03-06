// ====== Display Favorites ======
function displayFavorites() {
  const favoritesContent = document.getElementById("favoritesContent")

  if (!currentUser) {
    favoritesContent.innerHTML = `
      <div class="alert alert-warning">
        <h5>Please Login First</h5>
        <p>You need to login to view your favorites.</p>
        <a href="./login.html" class="btn btn-primary">Go to Login</a>
      </div>
    `
    return
  }

  if (favorites.length === 0) {
    favoritesContent.innerHTML = `
      <div class="alert alert-info text-center">
        <h5>No favorites yet</h5>
        <p>Add products to your favorites by clicking the heart icon</p>
        <a href="./index.html" class="btn btn-primary">Browse Products</a>
      </div>
    `
    return
  }

  let favoritesHTML = ""

  favorites.forEach((favoriteId) => {
    const product = products.find((p) => p.id === favoriteId)
    if (product) {
      favoritesHTML += `
        <div class="favorite-item">
          <div class="row w-100 align-items-center">
            <div class="col-md-3">
              <img src="${product.image}" style="width: 100px; height: 100px; object-fit: contain;">
            </div>
            <div class="col-md-3">
              <h6>${product.name}</h6>
              <span class="text-muted">${product.category}</span>
            </div>
            <div class="col-md-2">
              <p class="mb-0 text-success"><strong>$${product.price.toFixed(2)}</strong></p>
            </div>
            <div class="col-md-3 text-end">
              <button class="btn btn-sm btn-primary me-2" onclick="addFavoriteToCart(${product.id})">
                <i class="bi bi-cart-plus"></i> Add to Cart
              </button>
              <button class="btn btn-sm btn-danger" onclick="removeFavorite(${product.id})">
                <i class="bi bi-trash"></i> Remove
              </button>
            </div>
          </div>
        </div>
      `
    }
  })

  favoritesContent.innerHTML = favoritesHTML
}

// ====== Add Favorite to Cart ======
function addFavoriteToCart(productId) {
  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ ...product, quantity: 1 })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  alert(`${product.name} added to cart`)
}

// ====== Remove from Favorites ======
function removeFavorite(productId) {
  favorites = favorites.filter((id) => id !== productId)
  localStorage.setItem("favorites", JSON.stringify(favorites))
  displayFavorites()
}

// ====== Initialize Favorites Page ======
document.addEventListener("DOMContentLoaded", () => {
  displayFavorites()
})
