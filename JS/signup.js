const BASE_URL ="http://localhost:3000";

window.onload = function () {
  setupNavbar();
};

function doSignup() {
  var firstName = document.getElementById("firstName").value;
  var lastName = document.getElementById("lastName").value;
  var phone = document.getElementById("phone").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirmPassword").value;
  var errorBox = document.getElementById("errorBox");


  if (firstName === "" || lastName === "" || email === "" || password === "") {
    errorBox.textContent = "Please fill in all required fields.";
    errorBox.style.display = "block";
    return;
  }


  if (password.length < 6) {
    errorBox.textContent = "Password must be at least 6 characters.";
    errorBox.style.display = "block";
    return;
  }


  if (password !== confirmPassword) {
    errorBox.textContent = "Passwords do not match.";
    errorBox.style.display = "block";
    return;
  }
  fetch(`${BASE_URL}/users?email=${email}`)
    .then(res => res.json())
    .then(existingUsers => {
      if (existingUsers.length > 0) {
        errorBox.textContent = "Email already registered!";
        errorBox.style.display = "block";
        return;
      }


      const newUser = {
        firstname: firstName,
        lastname: lastName,
        phone: phone,
        email: email,
        password: password,
        role: "user",
        isActive: true
      };

      fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      })
        .then(res => res.json())
        .then(createdUser => {

          localStorage.setItem("userRole", createdUser.role);
          localStorage.setItem("userId", createdUser.id);


          window.location.href = "../HTML/home.html";
        })
        .catch(err => {
          console.error(err);
          errorBox.textContent = "Error signing up. Try again!";
          errorBox.style.display = "block";
        });
    })
    .catch(err => {
      console.error(err);
      errorBox.textContent = "Error checking email. Try again!";
      errorBox.style.display = "block";
    });

  errorBox.style.display = "none";
  localStorage.setItem("userRole", "user");
  window.location.href = "../HTML/home.html";
}

function setupNavbar() {
  var role = localStorage.getItem("userRole");

  var navLinks = document.querySelector(".nav-links");
  var navActions = document.querySelector(".nav-actions");


  navLinks.innerHTML = "";
  navActions.innerHTML = "";


  if (!role) {
    navLinks.innerHTML = `
      <a href="home.html">Explore</a>
    `;

    navActions.innerHTML = `
      <a href="./login.html" class="btn-login">Log In</a>
      <a href="./signup.html" class="btn-signup">Sign Up</a>
    `;
  }


  else if (role === "user") {
    navLinks.innerHTML = `
      <a href="home.html">Explore</a>
      <a href="my-campaigns.html">My Campaigns</a>
      <a href="my-pledges.html">My Pledges</a>
    `;

    navActions.innerHTML = `
      <button onclick="logout()" class="btn-signup">Logout</button>
    `;
  }


  else if (role === "admin") {
    navLinks.innerHTML = `
      <a href="home.html">Explore</a>
      <a href="admin-users.html">Admin</a>
    `;

    navActions.innerHTML = `
      <button onclick="logout()" class="btn-signup">Logout</button>
    `;
  }
}

function logout() {
  localStorage.clear();
  window.location.href = "./home.html";
}