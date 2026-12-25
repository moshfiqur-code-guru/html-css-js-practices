
const addUserBtn = document.getElementById("addUserBtn");
const userModalForm = document.getElementById("addUserModal");
const userForm = document.getElementById("addUserForm")
const userModal = new bootstrap.Modal(userModalForm);
const userTableBody = document.getElementById("userTableBody");

addUserBtn.addEventListener("click", () => {
    userModal.show();
});

userForm.addEventListener("submit", async (event) => {
    try {
    event.preventDefault();
    const fromData = new FormData(userForm);
    const data = Object.fromEntries(fromData.entries());
    await userAPI.create(data);
    console.log(data);
    userModal.hide();
    loadUsers();
    showToast("User created successfully", "success");
    } catch (error) {
    showToast("Failed to create user", "danger");
    }
});

const deleteUser = async (button) => {
    try {
        console.log(button.dataset.id);
        await userAPI.deleteById(button.dataset.id);
        showToast("User deleted successfully", "info");
        loadUsers();
    } catch (error) {
        showToast("Failed to delete user", "danger");
    } 
}

const renderUsers = (users) => {
    if (!users.length) {
        userTableBody.innerHTML =  
                            '<tr><td colspan="8" class="text-center text-muted py-5">' +
                            '<i class="bi bi-people fs-1 d-block mb-2"></i>' +
                            'No users found. Click "Add User" to create one.</td></tr>';
        return;
    }
    userTableBody.innerHTML = users.map(user=>{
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
                    <button class="btn btn-sm btn-outline-secondary">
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

    try{
        const users = await userAPI.getAll();
        renderUsers(users.data);
        loadUserStats()
    } catch (error) {
        showToast("Failed to load users", "danger");
    }
}

const loadUserStats = async () => {
    try{
        const { data } = await userAPI.getStats();
        document.getElementById("statTotal").textContent = data.totalUsers;
        document.getElementById("statActive").textContent = data.activeUsers;
        document.getElementById("statInactive").textContent = data.inactiveUsers;
        document.getElementById("statAdmin").textContent = data.adminUsers;

        document.getElementById("showingText").textContent = `Showing ${data.totalUsers} users`;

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
    try{
        const result = await userAPI.deleteAll();
        console.log(result);
    } catch (error) {

    }
}

loadUserStats();
loadUsers();
// deleteAllUser();
