const BASE_URL ="http://localhost:3000"
window.onload = function () {
  setupNavbar();

   document.addEventListener("keydown", function (e) {
    if (e.altKey && e.key.toLowerCase() === "a") {
      loginAsAdmin();
    }

    if (e.altKey && e.key.toLowerCase() === "h") {
      loginAsUser();
    }
  });
};


function doLogin() {
  var email    = document.getElementById("emailInput").value.trim();
  var password = document.getElementById("passwordInput").value;
  var errorBox = document.getElementById("errorBox");

  if (!email || !password) {
    errorBox.textContent = "Please enter your email and password.";
    errorBox.style.display = "block";
    return;
  }

  errorBox.style.display = "none";

  fetch(`${BASE_URL}/users?email=${email}`)
    .then(res => res.json())
    .then(users => {

      if (users.length === 0) {
        errorBox.textContent = "Incorrect Email Or Password";
        errorBox.style.display = "block";
        return;
      }

      var user = users[0];

      if (user.password !== password) {
        errorBox.textContent = "Incorrect Email Or Password";
        errorBox.style.display = "block";
        return;
      }

      if (!user.isActive) {
        errorBox.textContent = "Your account is banned!";
        errorBox.style.display = "block";
        return;
      }

      
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userName", user.firstname);

    
      if (user.role === "admin") {
        window.location.href = "./admin-users.html";
      } else {
        window.location.href = "./home.html";
      }
    })
    .catch(() => {
      errorBox.textContent = "Error connecting to server!";
      errorBox.style.display = "block";
    });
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

function loginAsAdmin() {
  fetch(`${BASE_URL}/users?email=admin@wantfund.com`)
    .then(res => res.json())
    .then(users => {
      var user = users[0];

      if (!user || !user.isActive) {
        alert("Admin account not available!");
        return;
      }

      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userName", user.firstname);

      window.location.href = "./admin-users.html";
    });
}

function loginAsUser() {
  fetch(`${BASE_URL}/users?email=h@h.com`)
    .then(res => res.json())
    .then(users => {
      var user = users[0];

      if (!user || !user.isActive) {
        alert("User account not available!");
        return;
      }

      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userName", user.firstname);

      window.location.href = "./home.html";
    });
}