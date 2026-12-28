
const addUserBtn = document.getElementById("addUserBtn");
const userModalForm = document.getElementById("addUserModal");
const userForm = document.getElementById("addUserForm")
const userModal = new bootstrap.Modal(userModalForm);
const deleteConfirmElement = document.getElementById("deleteConfirmModal");
const deleteConfirmModal = new bootstrap.Modal(deleteConfirmElement);
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const userTableBody = document.getElementById("userTableBody");
const prevPageBtn = document.querySelector("#prevPage button");
const nextPageBtn = document.querySelector("#nextPage button");
const searchInput = document.getElementById("searchInput");
const submitBtn = document.getElementById("submitBtn");

let page = 1;
let limit = 10;
let search = "";
let totalPages = 1;
let searchTimeout = 0;
let pendingDeleteId = null;

deleteConfirmElement.addEventListener("hidden.bs.modal", () => {
    pendingDeleteId = null;
});
let sortBy = "createdAt";
let sortOrder = "desc";



addUserBtn.addEventListener("click", () => {
    userForm.reset();
    document.getElementById("userId").value = "";
    userModal.show();
    submitBtn.textContent = "Save User";
});

userForm.addEventListener("submit", async (event) => {
    try {
        event.preventDefault();
        const fromData = new FormData(userForm);
        const data = Object.fromEntries(fromData.entries());
        const userId = document.getElementById("userId").value;
        if (userId) {
            await userAPI.updateById(userId, data);
            showToast("User updated successfully", "success");
        } else {
            await userAPI.create(data);
            showToast("User created successfully", "success");
        }
        // Remove focus from the submit button before Bootstrap hides the modal.
        document.activeElement?.blur();
        userModal.hide();
        userForm.reset();
        document.getElementById("userId").value = "";
        await loadUsers();
    } catch (error) {
        showToast("Failed to save user", "danger");
    }
});

const deleteUser = (button) => {
    pendingDeleteId = button.dataset.id;
    deleteConfirmModal.show();
}

confirmDeleteBtn.addEventListener("click", async () => {
    if (!pendingDeleteId) return;

    try {
        await userAPI.deleteById(pendingDeleteId);
        document.activeElement?.blur();
        deleteConfirmModal.hide();
        pendingDeleteId = null;
        showToast("User deleted successfully", "info");
        await loadUsers();
    } catch (error) {
        showToast("Failed to delete user", "danger");
    }
});

const editUser = async (button) => {
    const { data } = await userAPI.editById(button.dataset.id);
    document.getElementById("userId").value = data._id;
    document.getElementById("firstName").value = data.firstName;
    document.getElementById("lastName").value = data.lastName;
    document.getElementById("email").value = data.email;
    document.getElementById("phone").value = data.phone;
    document.getElementById("address").value = data.address;
    document.getElementById("role").value = data.role;
    document.getElementById("status").value = data.status;
    userModal.show();
    submitBtn.textContent = "Update User";
}


const renderUsers = (users) => {
    if (!users.length) {
        userTableBody.innerHTML =
            '<tr><td colspan="8" class="text-center text-muted py-5">' +
            '<i class="bi bi-people fs-1 d-block mb-2"></i>' +
            'No users found. Click "Add User" to create one.</td></tr>';
        return;
    }
    userTableBody.innerHTML = users.map(user => {
        const createdAt = user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "--";
        const updatedAt = user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : "--";
        return `
                <tr>
                <td>${user.firstName} ${user.lastName}</td>
                <td>${user.phone}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>  
                <td>${createdAt}</td>
                <td>${updatedAt}</td>
                <td class="text-end">
                    <button onclick="editUser(this)" data-id="${user._id}" class="btn btn-sm btn-outline-secondary">
                        <i class="bi bi-arrow-repeat"></i>
                    </button>
                    <button onclick="deleteUser(this)" data-id="${user._id}" class="btn btn-sm btn-outline-danger">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                </tr>
        `
    }).join("");
}

const loadUsers = async () => {
    userTableBody.innerHTML =
        '<tr><td colspan="8" class="text-center text-muted py-5">' +
        '<i class="bi bi-people fs-1 d-block mb-2"></i>' +
        'Loading...</td></tr>';

    try {
        const { data, pagination } = await userAPI.getAll(page, limit, search, sortBy, sortOrder);
        renderUsers(data);
        const currentPage = Number(pagination?.page ?? pagination?.page ?? page);
        totalPages = Number(pagination?.totalPages ?? pagination?.page?.totalPages ?? 1);
        const prevDisabled = currentPage <= 1;
        const nextDisabled = currentPage >= totalPages;

        document.getElementById("showingText").textContent =
            `Page ${currentPage} of ${totalPages} (Showing ${data.length} users)`;
        prevPageBtn.disabled = prevDisabled;
        nextPageBtn.disabled = nextDisabled;
        prevPageBtn.parentElement.classList.toggle("disabled", prevDisabled);
        nextPageBtn.parentElement.classList.toggle("disabled", nextDisabled);

        loadUserStats()
    } catch (error) {
        showToast("Failed to load users", "danger");
    }
}

prevPageBtn.addEventListener("click", () => {
    if (page > 1) {
        page--;
        loadUsers();
    }
});

nextPageBtn.addEventListener("click", () => {
    if (page < totalPages) {
        page++;
        loadUsers();
    }
});

document.querySelectorAll('input[name="sortBy"], input[name="sortOrder"]').forEach(radio => {
    radio.addEventListener("change", () => {
        sortBy = document.querySelector('input[name="sortBy"]:checked').value;
        sortOrder = document.querySelector('input[name="sortOrder"]:checked').value;
        page = 1;
        loadUsers();
    });
});

searchInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        search = searchInput.value.trim();
        page = 1;
        loadUsers();
    }, 500);
})

const loadUserStats = async () => {
    try {
        const { data } = await userAPI.getStats();
        document.getElementById("statTotal").textContent = data.totalUsers;
        document.getElementById("statActive").textContent = data.activeUsers;
        document.getElementById("statInactive").textContent = data.inactiveUsers;
        document.getElementById("statAdmin").textContent = data.adminUsers;
    } catch (error) {
        showToast("Failed to load user stats", "danger");
    }
}

function showToast(message, type) {
    const toastElement = document.getElementById("toast");
    toastElement.classList.remove(
        "text-bg-success",
        "text-bg-danger",
        "text-bg-warning",
        "text-bg-info",
        "text-bg-primary"
    );
    toastElement.classList.add(`text-bg-${type}`);
    document.getElementById("toastText").textContent = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastElement);
    toast.show();
}

const deleteAllUser = async () => {
    try {
        const result = await userAPI.deleteAll();
        console.log(result);
    } catch (error) {

    }
}

// loadUserStats();
loadUsers();
// deleteAllUser();
