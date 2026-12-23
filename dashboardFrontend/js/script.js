
const addUserBtn = document.getElementById("addUserBtn");
const userModalForm = document.getElementById("addUserModal");
const userForm = document.getElementById("addUserForm")
const userModal = new bootstrap.Modal(userModalForm);
const userTableBody = document.getElementById("userTableBody");

addUserBtn.addEventListener("click", () => {
    userModal.show();
});

userForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fromData = new FormData(userForm);
    const data = Object.fromEntries(fromData.entries());
    userAPI.create(data);
    console.log(data);
    userModal.hide();
    loadUsers();
})

const renderUsers = (users) => {
    if (!users.length) {
        userTableBody.innerHTML =  
                            '<tr><td colspan="8" class="text-center text-muted py-5">' +
                            '<i class="bi bi-people fs-1 d-block mb-2"></i>' +
                            'No users found. Click "Add User" to create one.</td></tr>';
        return;
    }
    userTableBody.innerHTML = users.map(user=>{
        const date = user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "--";
        return `
                <tr>
                <td>${user.firstName} ${user.lastName}</td>
                <td>${user.phone}</td>
                <td>${user.email}</td>
                <td>${user.address}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>  
                <td>${date}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-secondary">
                        <i class="bi bi-arrow-repeat"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger">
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
    } catch (error) {

    }
}


const deleteAllUser = async () => {
    try{
        const result = await userAPI.deleteAll();
        console.log(result);
    } catch (error) {

    }
}

loadUsers();
// deleteAllUser();