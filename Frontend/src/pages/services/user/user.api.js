const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Get own profile details
export const userDetails = async (token) => {
    const res = await fetch(`${BASE_URL}/api/user`, {
        method: "GET",
        headers: {
            "authorization": `Bearer ${token}`
        }
    });

    const data = await res.json();
    
    return data;
}

// Edit own profile details
export const editProfile = async (token, userData) => {
    const res = await fetch(`${BASE_URL}/api/user`, {
        method: "PATCH",
        headers: {
            "content-type": "application/json",
            "authorization": `Bearer ${token}`
        },
        body: JSON.stringify(userData)
    })

    const data = await res.json();

    return data;
}

// Delete own profile
export const deleteProfile = async (token, userId) => {
    const res = await fetch(`${BASE_URL}/api/user`, {
        method: "DELETE",
        headers: {
            "authorization": `Bearer ${token}`
        }
    });
    
    const data = await res.json();

    return data;
}