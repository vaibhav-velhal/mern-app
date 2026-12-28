const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Get all roles
export const getAllRoles = async (token) => {
    const res = await fetch(`${BASE_URL}/api/roles`, {
        method: "GET",
        headers: {
            "authorization": `Bearer ${token}`
        }
    });

    const data = await res.json();

    return data;
}

// Add role
export const addRole = async (token, newRole) => {
    const res = await fetch(`${BASE_URL}/api/roles`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            role: newRole
        })
    });

    const data = await res.json();

    return data;
}

// Edit Role
export const editRole = async (token, roleId, updatedRole) => {
    const res = await fetch(`${BASE_URL}/api/roles/${roleId}`, {
        method: "PATCH",
        headers: {
            "content-type": "application/json",
            "authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            role: updatedRole
        })
    });

    const data = await res.json();

    return data;
}

// Delete Role
export const deleteRole = async (token, roleId) => {
    const res = await fetch(`${BASE_URL}/api/roles/${roleId}`, {
        method: "DELETE",
        headers: {
            "content-type": "application/json",
            "authorization": `Bearer ${token}`
        }
    });

    const data = await res.json();

    return data;
}