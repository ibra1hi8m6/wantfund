window.onload = function () {
  setupNavbar();
};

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


var amount = localStorage.getItem("pledgeAmount");
    if (amount) {
      document.getElementById("pledgeDisplay").textContent = "$" + parseFloat(amount).toLocaleString();
    }

    // Get campaign name
    var campId = parseInt(localStorage.getItem("selectedCampaignId"));
    for (var i = 0; i < campaigns.length; i++) {
      if (campaigns[i].id === campId) {
        document.getElementById("campaignMsg").textContent =
          'You\'ve helped bring "' + campaigns[i].title + '" closer to its goal!';
        break;
      }
    }

    // Show toast notification
    var toast = document.getElementById("toast");
    toast.classList.add("show");
    setTimeout(function() {
      toast.classList.remove("show");
    }, 3000);