window.onload = function () {
  setupNavbar();
  loadMyPledges();
};

function loadMyPledges() {
  var userId = localStorage.getItem("userId");

  if (!userId) {
    alert("You must login first!");
    window.location.href = "./login.html";
    return;
  }

  fetch("http://localhost:3000/pledges?userId=" + userId)
    .then(res => res.json())
    .then(data => {
      showMyPledges(data);
    })
    .catch(() => {
      alert("Error loading pledges");
    });
}
function showMyPledges(pledges) {
  var container = document.getElementById("pledgesList");
  container.innerHTML = "";

  var totalAmount = 0;
  var campaignsSet = new Set(); // to count unique campaigns

  if (pledges.length === 0) {
    container.innerHTML = "<p>You have no pledges yet</p>";
    return;
  }

  pledges.forEach(p => {
    totalAmount += p.amount;
    campaignsSet.add(p.campaignId);

    // 🔥 get campaign info
    fetch("http://localhost:3000/campaigns/" + p.campaignId)
      .then(res => res.json())
      .then(c => {

        var item = document.createElement("div");
        item.className = "pledge-item";

        item.innerHTML = `
          <div class="pledge-info">
            <h3>${c.title}</h3>
            <div class="pledge-meta">
              <span class="pledge-amount">$${p.amount} pledged</span>
              <span>📅 ${new Date().toLocaleDateString()}</span>
            </div>
            <button class="btn-view" onclick="viewCampaign(${c.id})">
              View Campaign ↗
            </button>
          </div>
          <span class="badge-green">Completed</span>
        `;

        container.appendChild(item);
      });
  });

  // ✅ Update summary
  document.getElementById("totalAmount").textContent =
    "$" + totalAmount;

  document.getElementById("totalCampaigns").textContent =
    campaignsSet.size;
}
function viewCampaign(id) {
      localStorage.setItem("selectedCampaignId", id);
      window.location.href = "./campaign-detail.html";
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