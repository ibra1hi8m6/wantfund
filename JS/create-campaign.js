const BASE_URL ="http://localhost:3000"

window.onload = function () {

  checkEditMode();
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
function checkEditMode() {
  var campaignId = localStorage.getItem("selectedCampaignId");
  var userId = localStorage.getItem("userId");

  if (!campaignId) return;

  fetch(`${BASE_URL}/campaigns/` + campaignId)
    .then(res => res.json())
    .then(camp => {

      
      if (String(camp.creatorId) !== String(userId)) {
        return;
      }

     
      document.getElementById("campTitle").value = camp.title;
      document.getElementById("shortDesc").value = camp.description;
      document.getElementById("fullDesc").value = camp.fullDescription;
      document.getElementById("fundGoal").value = camp.goal;
      document.getElementById("deadline").value = camp.deadline;
      document.getElementById("category").value = camp.category;

      base64Image = camp.image || "";

     
      showExistingImage(camp.image);

      
      document.querySelector(".btn-create").textContent = "Update Campaign";

      
      showCreateNewButton();
    });
}


function showExistingImage(img) {
  if (!img) return;

  var preview = document.createElement("img");
  preview.src = img;
  preview.style.width = "100%";
  preview.style.marginTop = "10px";
  preview.style.borderRadius = "8px";

  document.querySelector(".drop-zone").appendChild(preview);
}
function showCreateNewButton() {
  var btn = document.createElement("button");
  btn.textContent = "Create New Instead";
  btn.className = "btn-NEW";

  btn.onclick = function () {
    localStorage.removeItem("selectedCampaignId");
    location.reload();
  };

  document.querySelector(".form-actions").prepend(btn);
}
function updateCount() {
      var val = document.getElementById("shortDesc").value;
      document.getElementById("charCount").textContent = val.length + "/100 characters";
    }
var base64Image = "";

document.getElementById("imgInput").addEventListener("change", function () {
  var file = this.files[0];

  if (!file) return;

  var reader = new FileReader();

  reader.onload = function () {
    base64Image = reader.result; 
  };

  reader.readAsDataURL(file); 
});
   function submitCampaign() {

  var campaignId = localStorage.getItem("selectedCampaignId");
  var title    = document.getElementById("campTitle").value;
  var shortDesc= document.getElementById("shortDesc").value;
  var fullDesc = document.getElementById("fullDesc").value;
  var goal     = document.getElementById("fundGoal").value;
  var deadline = document.getElementById("deadline").value;
  var category = document.getElementById("category").value;
  var errorBox = document.getElementById("errorBox");

  var userId = localStorage.getItem("userId");


  if (!userId) {
    alert("You must login first!");
    window.location.href = "../login/index.html";
    return;
  }

  if (title === "" || shortDesc === "" || fullDesc === "" || goal === "" || deadline === "" || category === "") {
    errorBox.textContent = "Please fill in all required fields.";
    errorBox.style.display = "block";
    return;
  }

  if (parseFloat(goal) <= 0) {
    errorBox.textContent = "Funding goal must be greater than 0.";
    errorBox.style.display = "block";
    return;
  }

  errorBox.style.display = "none";


  var campaign = {
    title: title,
    description: shortDesc,
    fullDescription: fullDesc,
    goal: Number(goal),
    deadline: deadline,
    category: category,
    creatorId: userId,
    isApproved: false, 
    image: base64Image || "" 
  };

   if (campaignId) {
    fetch(`${BASE_URL}/campaigns/` + campaignId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(campaign)
    })
    .then(() => {
      localStorage.removeItem("selectedCampaignId"); 
      window.location.href = "./my-campaigns.html";
    });

  } 
  
  else {
    fetch(`${BASE_URL}/campaigns`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(campaign)
    })
    .then(() => {
      window.location.href = "./my-campaigns.html";
    });
  }
}