// ====== Handle Login ======
function handleLogin() {
  const email = document.getElementById("loginEmail").value.trim()
  const password = document.getElementById("loginPassword").value.trim()

  const errorDiv = document.getElementById("loginError")
  errorDiv.classList.add("d-none")

  if (!email || !password) {
    errorDiv.innerHTML = "All fields are required"
    errorDiv.classList.remove("d-none")
    return
  }

  // Find user in Local Storage
  const users = JSON.parse(localStorage.getItem("users")) || []
  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    errorDiv.innerHTML = "Invalid email or password"
    errorDiv.classList.remove("d-none")
    return
  }

  // Successful login
  currentUser = user
  localStorage.setItem("currentUser", JSON.stringify(currentUser))

  alert(`Welcome back ${user.firstName}!`)
  window.location.href = "./index.html"
}

// ====== Setup Event Listeners ======
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("loginBtn").addEventListener("click", handleLogin)

  // Allow Enter key to submit
  document.getElementById("loginPassword").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      handleLogin()
    }
  })
})
