function getProductList() {
    const loader = document.querySelector(".loader");
    loader.classList.add("show");
    api_request.getProducts()
        .then((response) => {
            loader.classList.remove("show")
            const Tbody = document.getElementById("productTable");
            Tbody.innerHTML = "";
            for (let [index, product] of response.entries()) {
                let tr = `
                            <tr>
                                    <td>${index + 1}</td>
                                    <td><img style="display: block" width="30" src="${product.image}" alt="product image"/></td>
                                    <td>${product.title}</td>
                                    <td>${product.category}</td>
                                    <td>$${product.price.toFixed(2)}</td>
                                    <td>
                                        <button>edit</button>
                                        <button onclick="deletePostById(${product.id})">delete</button>
                                    </td>
                                </tr>`
                Tbody.innerHTML += tr;
            }
        })
}

function deletePostById(postID) {
    const confirmation = confirm("Are you sure to DELETE this");
    if (confirmation)
        api_request.deletePost(postID)
            .then(response => console.log(response))
}

function addNew() {
    const newProduct = {
        id: 1,
        title: "Example product",
        description: "Demo description",
        price: 30,
        category: "Clothing",
        image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png"
    }
    api_request.savePost(newProduct)
        .then(response => {
            getProductList()
            console.log(response)
        })
}

// const addNewBtn = document.getElementById("addnew")
// addNewBtn.addEventListener('click', addNew)


getProductList()
