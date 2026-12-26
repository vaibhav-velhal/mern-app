import { useAuth } from "../../context/AuthContext";

import { registerUser } from "./../../services/auth/auth.api.js";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

// Icons
import { IoPersonAddSharp } from "react-icons/io5";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { IoMdPersonAdd } from "react-icons/io";

function Register() {
    
    const { token, user: currentUser } = useAuth();

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    // Handle Registration
    const handleRegistration = async (event) => {
        event.preventDefault();

        const userData = {
            firstName,
            lastName,
            email,
            password,
            role
        };

        try {
            
            const res = await registerUser(token, userData);
    
            alert(res.msg);
    
            setFirstName("");
            setLastName("");
            setEmail("");
            setPassword("");

        } catch (error) {
            if (!navigator.onLine) {
                alert("Please check your internet connection");
            } else {
                alert(error.message || "Registration failed");
            }
            console.error("Registration failed:", error);
        }
    }

    function togglePasswordVisibility() {
        setShowPassword(!showPassword);
    }

    return(
        <>
            <div className="container registration-page">
                <div className="row align-items-center">
                    <div className="col-12 col-md-4 text-center my-3 my-md-0">
                        <IoMdPersonAdd className="person-icon mb-2" size={60} />
                        <h1 className="w-auto admin-heading">Add User</h1>
                        <h4 className="text-secondary">Let user join the system</h4>
                    </div>

                    <div className="col-12 col-md-8">
                        <section>
                            <div className="d-flex justify-content-center align-items-center">
                                <div className="card border-0 bg-light bg-opacity-50 shadow rounded-5">
                                    <div className="card-body p-4 p-md-5">

                                        <form method="post" onSubmit={handleRegistration}>
                                                <div className="fullName d-md-flex gap-md-2">
                                                    <div className="firstName-input mb-3">
                                                        <label htmlFor="firstName" className="form-label">First Name:</label>
                                                        <input 
                                                            type="text" 
                                                            id="firstName"
                                                            className="form-control"
                                                            name="firstName"
                                                            placeholder="First Name"
                                                            title="First must be 2 to 20 characters."
                                                            minLength={2}
                                                            maxLength={20}
                                                            pattern="[A-Za-z ]+"
                                                            // pattern="(?=.*[a-z])(?=.*[A-Z]).{2,20}"
                                                            value={firstName}
                                                            onChange={(e) => setFirstName(e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                    
                                                    <div className="lastName-input mb-3">
                                                        <label htmlFor="lastName" className="form-label">Last Name:</label>
                                                        <input 
                                                            type="text" 
                                                            id="lastName"
                                                            className="form-control" 
                                                            name="lastName"
                                                            placeholder="Last Name"
                                                            title="Last name must be 2 to 20 characters."
                                                            minLength={2}
                                                            maxLength={20}
                                                            pattern="[A-Za-z ]+"
                                                            value={lastName}
                                                            onChange={(e) => setLastName(e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="select-role d-flex align-items-center gap-2 mb-3">
                                                    <label htmlFor="select-role" className="form-label m-0">Select Role :</label>
                                                    <select 
                                                        id="select-role" name="select-role"
                                                        className="btn border-dark border-opacity-50"
                                                        value={role} 
                                                        onChange={ (e) => setRole(e.target.value) }
                                                    >
                                                        <option id="" name="" value="" disabled>Select</option>
                                                        <option id="Manager" name="Manager" value="Manager">Manager</option>
                                                        <option id="User" name="User" value="User">User</option>
                                                    </select>
                                                </div>
                                                
                                                <div className="email-input mb-3">
                                                    <label htmlFor="email" className="form-label">Email:</label>
                                                    <input 
                                                        type="email" 
                                                        id="email"
                                                        className="form-control" 
                                                        name="email"
                                                        placeholder="Email Address"
                                                        title="Enter your valid email."
                                                        maxLength={30}
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        required
                                                    />
                                                </div>
                                                <div className="password-field">
                                                    <label htmlFor="password" className="form-label">Password:</label>
                                                    <div className="password-input mb-3 d-flex">
                                                        <input
                                                            type={showPassword ? "text" : "password"}
                                                            id="password"
                                                            className="form-control" 
                                                            name="password"
                                                            placeholder="Create password"
                                                            title="Password must be 8-20 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
                                                            minLength={8} maxLength={12}
                                                            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,12}"
                                                            value={password}
                                                            onChange={(e) => setPassword(e.target.value)}
                                                            required
                                                        />
                                                        <button className="input-group-text" type="button" onClick={togglePasswordVisibility}>
                                                            {
                                                                showPassword ? <FaRegEye /> : <FaRegEyeSlash />
                                                            }
                                                        </button>
                                                    </div>
                                                </div>
                                                
                                                <button className="btn w-100 btn-primary" type="submit"><IoPersonAddSharp className="mb-1" /> Create User</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register;