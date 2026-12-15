

function saveUser() {

    newUser = {
        firstname: "Moshfiq",
        lastname: "Sadik",
        email: "example2@gmail.com",
        gendar: "Male"
    }

    api_request.createUser(newUser)
        .then(response => response.json())
        .catch(error => console.log(error));
}

const addUser = document.getElementById("addUser");
addUser.addEventListener("click", saveUser);