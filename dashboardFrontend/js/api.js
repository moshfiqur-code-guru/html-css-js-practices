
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
    getAll: () => apiReq("users", { method: 'GET' }),
    getStats: () => apiReq("users/stats", { method: 'GET' }),
    deleteAll: () => apiReq("users", { method: 'DELETE' }),
    deleteById: (id) => apiReq("users/" + id, { method: 'DELETE' }),
}


