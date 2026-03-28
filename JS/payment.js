const BASE_URL ="http://localhost:3000";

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
   
   
   var campId = localStorage.getItem("selectedCampaignId");

fetch(`${BASE_URL}/campaigns/` + campId)
  .then(res => res.json())
  .then(camp => {
    document.getElementById("orderCampaignName").textContent = camp.title;
  });

  
    function setAmount(amount, btn) {
      document.getElementById("pledgeAmount").value = amount;

     
      var btns = document.querySelectorAll(".preset-btn");
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
      }
      btn.classList.add("active");
      updateOrder();
    }

   
    function updateOrder() {
      var amount = parseFloat(document.getElementById("pledgeAmount").value);

      if (isNaN(amount) || amount <= 0) {
        document.getElementById("orderPledge").textContent = "$0";
        document.getElementById("orderFee").textContent    = "$0";
        document.getElementById("orderTotal").textContent  = "$0";
        return;
      }

      var fee   = Math.round(amount * 0.03 * 100) / 100;
      var total = amount + fee;

      document.getElementById("orderPledge").textContent = "$" + amount;
      document.getElementById("orderFee").textContent    = "$" + fee.toFixed(2);
      document.getElementById("orderTotal").textContent  = "$" + total.toFixed(2);
    }

    function toggleCardFields() {
      var selected = document.querySelector('input[name="payMethod"]:checked').value;
      if (selected === "card") {
        document.getElementById("cardFields").style.display = "block";
      } else {
        document.getElementById("cardFields").style.display = "none";
      }
    }

    function completePledge() {
  var amount = parseFloat(document.getElementById("pledgeAmount").value);

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a pledge amount.");
    return;
  }

  var userId = localStorage.getItem("userId");
  var campaignId = localStorage.getItem("selectedCampaignId");

  if (!userId) {
    alert("You must login first!");
    window.location.href = "./login.html";
    return;
  }

  var pledge = {
    campaignId: campaignId,
    userId: userId,
    amount: amount
  };

  fetch(`${BASE_URL}/pledges`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(pledge)
  })
  .then(function (res) {
    return res.json();
  })
  .then(function () {
    
    localStorage.setItem("pledgeAmount", amount);

    
    window.location.href = "./payment-success.html";
  })
  .catch(function () {
    alert("Error saving pledge");
  });
}