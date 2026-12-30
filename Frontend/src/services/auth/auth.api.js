const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Registration
export const registerUser = async (token, 
                firstName,
                lastName,
                email,
                password,
                role
            ) => {
    const res = await fetch(`${BASE_URL}/api/auth/registration`, {
        method: "POST",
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

    if(!res.ok) {
        throw new Error(data.msg || "Registration failed");
    }

    return data;
}

// Login
export const loginUser = async (email, password) => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({email, password})
    });

    
    const data = await res.json();

    return data;
}