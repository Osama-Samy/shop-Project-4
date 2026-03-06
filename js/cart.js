// ====== Display Cart ======
function displayCart() {
  const cartContent = document.getElementById("cartContent")

  if (!currentUser) {
    cartContent.innerHTML = `
      <div class="alert alert-warning">
        <h5>Please Login First</h5>
        <p>You need to login to view your cart.</p>
        <a href="./login.html" class="btn btn-primary">Go to Login</a>
      </div>
    `
    return
  }

  if (cart.length === 0) {
    cartContent.innerHTML = `
      <div class="alert alert-info text-center">
        <h5>Your cart is empty</h5>
        <p>Start adding products to your cart</p>
        <a href="./index.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `
    return
  }

  let cartHTML = ""
  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal

    cartHTML += `
      <div class="cart-item">
        <div class="row w-100 align-items-center">
          <div class="col-md-3">
            <img src="${item.image}" style="width: 100px; height: 100px; object-fit: contain;">
          </div>
          <div class="col-md-3">
            <h6>${item.name}</h6>
            <span class="text-muted">${item.category}</span>
          </div>
          <div class="col-md-2 text-center">
            <p class="mb-0"><strong>$${item.price.toFixed(2)}</strong></p>
          </div>
          <div class="col-md-2">
            <div class="quantity-controls">
              <button class="btn btn-sm btn-outline-secondary" onclick="decreaseQuantity(${item.id})">-</button>
              <span class="mx-2">${item.quantity}</span>
              <button class="btn btn-sm btn-outline-secondary" onclick="increaseQuantity(${item.id})">+</button>
            </div>
          </div>
          <div class="col-md-2 text-end">
            <p class="mb-0 text-success"><strong>$${itemTotal.toFixed(2)}</strong></p>
            <button class="btn btn-sm btn-outline-danger btn-sm" onclick="removeFromCart(${item.id})">
              <i class="bi bi-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>
    `
  })

  cartContent.innerHTML =
    cartHTML +
    `
    <div id="cartSummary" class="mt-4 p-3 bg-light rounded">
      <div class="row">
        <div class="col-md-8 text-end">
          <h5>Total:</h5>
        </div>
        <div class="col-md-4">
          <h5 class="text-success">$${total.toFixed(2)}</h5>
        </div>
      </div>
      <button class="btn btn-success w-100 mt-3">
        <i class="bi bi-check-circle"></i> Proceed to Checkout
      </button>
    </div>
  `
}

// ====== Increase Quantity ======
function increaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId)
  if (item) {
    item.quantity += 1
    localStorage.setItem("cart", JSON.stringify(cart))
    displayCart()
  }
}

// ====== Decrease Quantity ======
function decreaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId)
  if (item && item.quantity > 1) {
    item.quantity -= 1
    localStorage.setItem("cart", JSON.stringify(cart))
    displayCart()
  }
}

// ====== Remove from Cart ======
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId)
  localStorage.setItem("cart", JSON.stringify(cart))
  displayCart()
}

// ====== Initialize Cart Page ======
document.addEventListener("DOMContentLoaded", () => {
  displayCart()
})
