
const base_API_URL = "http://localhost:5050/api";

const apiReq = async (endpoint, options) => {
    const response = await fetch(`${base_API_URL}/${endpoint}`,
        { ...options, headers: { "Content-Type": "application/json" } });
    const result = await response.json();

    //error handling later

    return result;
}

const userAPI = {
    create: (data) => apiReq("users", { method: 'POST', body: JSON.stringify(data) }),
    getAll: (page = 1, limit = 10, search = "", sortBy = "createdAt", sortOrder = "desc") => apiReq(`users?page=${page}&limit=${limit}&search=${search}&sortBy=${sortBy}&sortOrder=${sortOrder}`, { method: 'GET' }),
    getStats: () => apiReq("users/stats", { method: 'GET' }),
    deleteAll: () => apiReq("users", { method: 'DELETE' }),
    editById: (id) => apiReq("users/" + id, { method: 'GET' }),
    updateById: (id, data) => apiReq("users/" + id, { method: 'PATCH', body: JSON.stringify(data) }),
    deleteById: (id) => apiReq("users/" + id, { method: 'DELETE' }),
}


