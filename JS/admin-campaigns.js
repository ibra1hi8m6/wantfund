var users = [];
var campaigns = [];
var searchText = "";
var statusFilter = "all";
var deleteId = null;

window.onload = function () {
  loadAllData();
};

function loadAllData() {
  Promise.all([
    fetch("http://localhost:3000/campaigns").then(res => res.json()),
    fetch("http://localhost:3000/users").then(res => res.json())
  ])
  .then(([campData, userData]) => {
    campaigns = campData;
    users = userData;
    applyFilters();
  });
}
window.onload = function () {
  loadAllData();
};

function loadAllData() {
  Promise.all([
    fetch("http://localhost:3000/campaigns").then(res => res.json()),
    fetch("http://localhost:3000/users").then(res => res.json())
  ])
  .then(([campData, userData]) => {
    campaigns = campData;
    users = userData;
    applyFilters();
  });
}

function getUserName(userId) {
  var user = users.find(u => u.id == userId);
  return user ? (user.firstname + " " + user.lastname) : "Unknown";
}



function showCampaigns(list) {
  var tbody = document.getElementById("campsTableBody");
  tbody.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var c = list[i];

    var status = getStatus(c);

    var badgeClass = "badge-green";
    if (status === "pending") badgeClass = "badge-yellow";

    var row = document.createElement("tr");

    row.innerHTML =
      '<td>' +
      '<div class="camp-name">' + c.title + '</div>' +
      '<div class="camp-tagline">' + c.description + '</div>' +
      '</td>' +

      '<td>' + getUserName(c.creatorId) + '</td>' +

      '<td><span class="badge-cat">' + c.category + '</span></td>' +

      '<td>' +
      '<div class="goal-main">$' + c.goal + '</div>' +
      '</td>' +

      '<td><span class="' + badgeClass + '">' + status + '</span></td>' +

      '<td>' +
      '<div class="action-btns">' +


      '<button class="' + (c.isApproved ? "btn-unapprove" : "btn-approve") + '" onclick="toggleApprove(\'' + c.id + '\')">' +
      (c.isApproved ? " Unapprove" : " Approve") +
      '</button>' +


      '<button class="btn-icon" onclick="askDelete(\'' + c.id + '\')">🗑</button>' +

      '</div>' +
      '</td>';

    tbody.appendChild(row);
  }

  updateStats();
}
function toggleApprove(id) {
  var camp = campaigns.find(c => c.id == id);

  fetch("http://localhost:3000/campaigns/" + id, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      isApproved: !camp.isApproved
    })
  })
    .then(() => {
      showToast(camp.isApproved ? "Campaign unapproved." : "Campaign approved.");
      loadCampaigns();
    });
}

function searchCampaigns(text) {
  searchText = text.toLowerCase();
  applyFilters();
}

function filterStatus(val) {
  statusFilter = val;
  applyFilters();
}

function applyFilters() {
  var result = [];

  for (var i = 0; i < campaigns.length; i++) {
    var c = campaigns[i];
    var status = getStatus(c);

    var matchSearch =
      c.title.toLowerCase().includes(searchText) ||
      c.creatorId.toLowerCase().includes(searchText);

    var matchStatus =
      statusFilter === "all" || status === statusFilter;

    if (matchSearch && matchStatus) {
      result.push(c);
    }
  }

  showCampaigns(result);
}
function getStatus(campaign) {
  return campaign.isApproved ? "approved" : "pending";
}

function askDelete(id) {
  deleteId = id;
  document.getElementById("deleteModal").classList.add("open");
}

function closeModal() {
  document.getElementById("deleteModal").classList.remove("open");
  deleteId = null;
}

function confirmDelete() {
  fetch("http://localhost:3000/campaigns/" + deleteId, {
    method: "DELETE"
  })
    .then(() => {
      closeModal();
      showToast("Campaign deleted.");
      loadCampaigns();
    });
}

function updateStats() {
  var pending = 0;
  var approved = 0;

  for (var i = 0; i < campaigns.length; i++) {
    if (campaigns[i].isApproved) approved++;
    else pending++;
  }

  document.getElementById("pendingCount").textContent = pending;
  document.getElementById("approvedCount").textContent = approved;
  document.getElementById("rejectedCount").textContent = 0;
}

function showToast(message) {
  var toast = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = message;
  toast.classList.add("show");
  setTimeout(function () { toast.classList.remove("show"); }, 3000);
}

// Close modal when clicking outside it
document.getElementById("deleteModal").onclick = function (e) {
  if (e.target === this) closeModal();
};

function logout() {
  localStorage.clear();
  window.location.href = "home.html";
}