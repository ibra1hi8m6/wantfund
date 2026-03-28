const BASE_URL ="http://localhost:3000"
var users = [];
var currentUserId = localStorage.getItem("userId"); 

window.onload = function () {
  loadUsers();
};

function loadUsers() {
  fetch(`${BASE_URL}/users`)
    .then(res => res.json())
    .then(data => {
      users = data;
      showUsers(users);
      updateStats();
    });
} 
   

    function showUsers(list) {
  var tbody = document.getElementById("usersTableBody");
  tbody.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var u = list[i];

    var fullName = u.firstname + " " + u.lastname;

    var row = document.createElement("tr");

    row.innerHTML =
      '<td>' +
        '<div class="user-name">' + fullName + '</div>' +
        '<div class="user-id">ID: ' + u.id + '</div>' +
      '</td>' +
      '<td>' +
        '<div class="contact-col">' +
          '<div>✉ ' + u.email + '</div>' +
        '</div>' +
      '</td>' +
      

      '<td>' +
        (!u.isActive
          ? '<span class="badge-banned">⊘ banned</span>'
          : '<span class="badge-active">✓ active</span>') +
      '</td>' +

      '<td style="text-align:right;">' +
        (u.id !== currentUserId && u.role !== "admin"
          ? (!u.isActive
              ? '<button class="btn-unban" onclick="toggleBan(\'' + u.id + '\')">✓ Unban</button>'
              : '<button class="btn-ban" onclick="toggleBan(\'' + u.id + '\')">⊘ Ban</button>')
          : '') +
      '</td>';

    tbody.appendChild(row);
  }

  document.getElementById("usersCountLabel").textContent =
    "All Users (" + list.length + ")";
  document.getElementById("totalUsersCount").textContent =
  users.length;
}
    function toggleBan(userId) {
  var user = users.find(u => u.id == userId);

  fetch(`${BASE_URL}/users/` + userId, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      isActive: !user.isActive
    })
  })
    .then(() => {
      showToast(!user.isActive ? "User unbanned." : "User banned.");
      loadUsers(); 
    });
}
function updateStats() {
  var active = 0;
  var banned = 0;

  for (var i = 0; i < users.length; i++) {
    if (users[i].isActive) active++;
    else banned++;
  }

  document.getElementById("activeCount").textContent = active;
  document.getElementById("bannedCount").textContent = banned;
}
function searchUsers(text) {
  var result = [];
  var t = text.toLowerCase();

  for (var i = 0; i < users.length; i++) {
    var fullName = users[i].firstname + " " + users[i].lastname;

    if (
      fullName.toLowerCase().includes(t) ||
      users[i].email.toLowerCase().includes(t)
    ) {
      result.push(users[i]);
    }
  }

  showUsers(result);
}
    function showToast(message) {
      var toast = document.getElementById("toast");
      document.getElementById("toastMsg").textContent = message;
      toast.classList.add("show");
      setTimeout(function() {
        toast.classList.remove("show");
      }, 3000);
    }