// ---------------------------------------------------------
// 1. DATA
// For now users live in this array (they disappear on refresh).
// BACKEND PRACTICE: replace this with data from your API/database.
// ---------------------------------------------------------
let users = [];
let nextId = 1;

// Grab the elements we need
const tableBody    = document.getElementById("userTableBody");
const searchInput  = document.getElementById("searchInput");
const addUserForm  = document.getElementById("addUserForm");
const modalElement = document.getElementById("addUserModal");

// ---------------------------------------------------------
// 2. SHOW USERS IN THE TABLE
// ---------------------------------------------------------
function renderTable() {
  const text = searchInput.value.toLowerCase();

  // Keep only users that match the search box
  const filtered = users.filter(function (u) {
    return (u.firstName + " " + u.lastName).toLowerCase().includes(text)
        || u.email.toLowerCase().includes(text)
        || u.post.toLowerCase().includes(text);
  });

  tableBody.innerHTML = "";

  if (filtered.length === 0) {
    tableBody.innerHTML =
      '<tr><td colspan="6" class="text-center text-muted py-5">' +
      '<i class="bi bi-people fs-1 d-block mb-2"></i>' +
      'No users yet. Click "Add User" to create one.</td></tr>';
  }

  filtered.forEach(function (u) {
    const initials = u.firstName.charAt(0) + u.lastName.charAt(0);
    const statusClass = u.status === "Active" ? "badge-active" : "badge-inactive";

    tableBody.innerHTML += `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-3">
            <span class="avatar">${escapeHtml(initials.toUpperCase())}</span>
            <div>
              <div class="fw-semibold">${escapeHtml(u.firstName)} ${escapeHtml(u.lastName)}</div>
              <small class="text-muted">${escapeHtml(u.email)}</small>
            </div>
          </div>
        </td>
        <td>${escapeHtml(u.phone)}</td>
        <td>${escapeHtml(u.address)}</td>
        <td><span class="post-pill">${escapeHtml(u.post)}</span></td>
        <td><span class="badge-status ${statusClass}">${u.status}</span></td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-secondary" onclick="toggleStatus(${u.id})" title="Toggle status">
            <i class="bi bi-arrow-repeat"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${u.id})" title="Delete">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>`;
  });

  document.getElementById("showingText").textContent = "Showing " + filtered.length + " users";
  updateStats();
}

// ---------------------------------------------------------
// 3. UPDATE THE NUMBERS AT THE TOP
// ---------------------------------------------------------
function updateStats() {
  document.getElementById("statTotal").textContent    = users.length;
  document.getElementById("statActive").textContent   = users.filter(u => u.status === "Active").length;
  document.getElementById("statInactive").textContent = users.filter(u => u.status === "Inactive").length;
}

// ---------------------------------------------------------
// 4. ADD A USER (form submit)
// ---------------------------------------------------------
addUserForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Show Bootstrap validation messages if something is empty/invalid
  if (!addUserForm.checkValidity()) {
    addUserForm.classList.add("was-validated");
    return;
  }

  const newUser = {
    id: nextId++,
    firstName: document.getElementById("firstName").value.trim(),
    lastName:  document.getElementById("lastName").value.trim(),
    email:     document.getElementById("email").value.trim(),
    phone:     document.getElementById("phone").value.trim(),
    address:   document.getElementById("address").value.trim(),
    post:      document.getElementById("post").value.trim(),
    status:    document.getElementById("status").value
  };

  // BACKEND PRACTICE: send newUser to your server here, for example:
  // fetch("/api/users", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(newUser)
  // }).then(res => res.json()).then(() => loadUsers());

  users.push(newUser);
  renderTable();

  // Reset the form, close the modal and show a message
  addUserForm.reset();
  addUserForm.classList.remove("was-validated");
  bootstrap.Modal.getInstance(modalElement).hide();
  showToast("User added successfully.");
});

// ---------------------------------------------------------
// 5. DELETE AND TOGGLE STATUS
// BACKEND PRACTICE: these would call DELETE / PUT on your API.
// ---------------------------------------------------------
function deleteUser(id) {
  users = users.filter(u => u.id !== id);
  renderTable();
  showToast("User deleted.");
}

function toggleStatus(id) {
  const user = users.find(u => u.id === id);
  user.status = user.status === "Active" ? "Inactive" : "Active";
  renderTable();
}

// ---------------------------------------------------------
// 6. SMALL HELPERS
// ---------------------------------------------------------
// Stops users from injecting HTML into the table
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Shows the green message in the bottom-right corner
function showToast(message) {
  document.getElementById("toastText").textContent = message;
  new bootstrap.Toast(document.getElementById("successToast")).show();
}

// Search as you type
searchInput.addEventListener("input", renderTable);

// Draw the table when the page opens
renderTable();
