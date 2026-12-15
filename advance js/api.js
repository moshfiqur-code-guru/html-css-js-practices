// Api end point = api url in a constant

const API_END_POINT = {
    URL: 'https://fakestoreapi.com/products',
}

function APIrequest() {

    function getProducts() {
        return fetch(API_END_POINT.URL, { method: 'GET' })
            .then((response) => {
                return response.json()
            })
            .catch((error) => {
                console.log(error)
            })
    }

    function deletePost(postID) {
        return fetch(`${API_END_POINT.URL}/${postID}`, { method: 'DELETE' })
            .then((response) => response.json())
            .catch((error) => console.log(error))
    }

    function savePost(data) {
        return fetch(`${API_END_POINT.URL}`, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })

    }

    function getUser() {
        return fetch('http://localhost:5050/users', { method: 'GET' })
            .then(response => response.json())
            .catch(error => console.log(error));
    }

    function createUser(data) {
        return fetch('http://localhost:5050/users', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
    }



    return { getProducts, deletePost, savePost, createUser }
}

const api_request = APIrequest();

// api_request.getUser().then(response => console.log(response));

