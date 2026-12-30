const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Get all users
export const allUsers = async (token, page, limit, search) => {
    const res = await fetch(`${BASE_URL}/api/allUsers?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`, {
        method: "GET",
        headers: {
            "authorization": `Bearer ${token}`
        }
    })

    const data = await res.json();

    return data;
}

// Get a single user from all users
export const singleUser = async (userId, token) => {
    const res = await fetch(`${BASE_URL}/api/allUsers/${userId}`, {
        method: "GET",
        headers: {
            "authorization": `Bearer ${token}`
        }
    });

    const data = await res.json();
    
    return data;
}


// Delete a single user
export const deleteUser = async (userId, token) => {
    const res = await fetch(`${BASE_URL}/api/allUsers/${userId}`, {
        method: "DELETE",
        headers: {
            "authorization": `Bearer ${token}`
        }
    });
    
    const data = await res.json();

    return data;
}

// Edit a single user
export const editUser = async (token, userId, firstName,
                lastName,
                email,
                password,
                role
    ) => {

        const res = await fetch(`${BASE_URL}/api/allUsers/${userId}`, {
            method: "PATCH",
            headers: {
                "content-type": "application/json",
                "authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                firstName,
                lastName,
                email,
                password,
                role
            })
        });

        const data = await res.json();

        return data;
}