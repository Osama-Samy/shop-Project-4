// ====== Handle Sign Up ======
function handleSignup() {
  const firstName = document.getElementById("firstName").value.trim()
  const lastName = document.getElementById("lastName").value.trim()
  const email = document.getElementById("signupEmail").value.trim()
  const password = document.getElementById("signupPassword").value.trim()

  const errorDiv = document.getElementById("signupError")
  const successDiv = document.getElementById("signupSuccess")

  errorDiv.classList.add("d-none")
  successDiv.classList.add("d-none")

  // Validate inputs
  if (!firstName || !lastName || !email || !password) {
    errorDiv.innerHTML = "All fields are required"
    errorDiv.classList.remove("d-none")
    return
  }


  // Check if email already exists
  const users = JSON.parse(localStorage.getItem("users")) || []
  if (users.find((user) => user.email === email)) {
    errorDiv.innerHTML = "Email already registered"
    errorDiv.classList.remove("d-none")
    return
  }

  // Create new user
  const newUser = { firstName, lastName, email, password }
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users))

  successDiv.innerHTML =
    "Account created successfully! Redirecting to login..."
  successDiv.classList.remove("d-none")

  // Clear form
  document.getElementById("signupForm").reset()

  // Redirect to login after 2 seconds
  setTimeout(() => {
    window.location.href = "./login.html"
  }, 2000)
}

// ====== Setup Event Listeners ======
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("signupBtn").addEventListener("click", handleSignup)

  // Allow Enter key to submit
  document
    .getElementById("signupPassword")
    .addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        handleSignup()
      }
    })
})
