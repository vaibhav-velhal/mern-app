import { useAuth } from "../../context/AuthContext.jsx";
import RoleManagement from "./components/RoleManagement.jsx";

import { registerUser } from "../../services/auth/auth.api.js";
import { getAllRoles } from "../../services/roles/roles.api.js";

import { useEffect, useState } from "react";

// Icons
import { IoMdPersonAdd } from "react-icons/io";
import { IoPersonAddSharp } from "react-icons/io5";
import { FaRegEye, FaRegEyeSlash, FaPlus } from "react-icons/fa6";

function Management() {
    
    const { token } = useAuth();

    // Loaders
    const [isRegistering, setIsRegistering] = useState(false);

    const [rolesData, setRolesData] = useState([]);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [selectedUserRole, setSelectedUserRole] = useState(""); // Select role to add new user

    const [showPassword, setShowPassword] = useState(false);
    
    
    // ********** Handle Registration ********** //
    const handleRegistration = async (event) => {
        event.preventDefault();

        setIsRegistering(true);
        
        try {
            
            const res = await registerUser(token, 
                    firstName,
                    lastName,
                    email,
                    password,
                    selectedUserRole
                );
    
            if(res.status === true) {
                alert(res.msg);
                
                setFirstName("");
                setLastName("");
                setEmail("");
                setPassword("");
                setSelectedUserRole("");
            } else {
                alert(res.msg || "Something went wrong")
            }

        } catch (error) {
            if (!navigator.onLine) {
                alert("Please check your internet connection");
            } else {
                alert(error.message || "Registration failed");
            }
            console.error("Registration failed:", error);
        } finally {
            setIsRegistering(false);
        }
    }

    function togglePasswordVisibility() {
        setShowPassword(!showPassword);
    }

    // Get all Roles
    const fetchRoles = async () => {
        try{
            const res = await getAllRoles(token);
            
            setRolesData(res.rolesData);
            
        } catch(error) {
            console.log(error);
        }
    }
    
    useEffect(() => {
        fetchRoles();
    }, [token]);
    

    return(
        <div className="container management-page">
            <div className="row gap-5 gap-md-0 mt-5">

                <div className="col-12 col-md-6">
                    <div className="card bg-light bg-opacity-50 shadow p-4 rounded-5">

                        <div className="card-header-data text-center">
                            <h2 className="admin-heading m-0"><IoMdPersonAdd className="person-icon mb-2" /> Add New User</h2>
                            <h5 className="text-secondary m-0">Create a new account</h5>
                        </div>
                        <hr />
                        <div className="card-body pt-0">

                            <form method="post" onSubmit={handleRegistration}>
                                    <div className="fullName d-md-flex gap-md-2">
                                        <div className="firstName-input mb-3">
                                            <label htmlFor="firstName" className="form-label fw-semibold">First Name:</label>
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
                                            <label htmlFor="lastName" className="form-label fw-semibold">Last Name:</label>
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
                                        <label htmlFor="select-role" className="form-label fw-semibold m-0">Select Role :</label>
                                        <select 
                                            id="select-role" name="select-role"
                                            className="btn border-dark border-opacity-50"
                                            value={selectedUserRole} 
                                            onChange={ (e) => setSelectedUserRole(e.target.value) }
                                        >
                                            <option value="" disabled>Select</option>
                                            {
                                                rolesData.map((userRole) => (
                                                    <option key={userRole._id} id={userRole._id} name={userRole.role} value={userRole._id} >{userRole.role}</option>
                                                ))
                                            }
                                        </select>
                                    </div>
                                    
                                    <div className="d-md-flex gap-md-2">
                                        <div className="email-input mb-3">
                                            <label htmlFor="email" className="form-label fw-semibold">Email:</label>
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
                                            <label htmlFor="password" className="form-label fw-semibold">Password:</label>
                                            <div className="password-input mb-3 d-flex">
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    id="password"
                                                    className="form-control" 
                                                    name="password"
                                                    placeholder="Create password"
                                                    title="Password must be 8-12 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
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
                                    </div>
                                    
                                    <button 
                                        className="btn w-100 btn-primary" 
                                        type="submit"
                                        disabled={ 
                                            firstName === "" ||
                                            lastName === "" ||
                                            email === "" ||
                                            password === "" ||
                                            selectedUserRole === "" || isRegistering
                                        }
                                    >
                                        {
                                            isRegistering ?(
                                                <>
                                                    <span
                                                        className="spinner-border spinner-border-sm"
                                                        role="status"
                                                        aria-hidden="true"
                                                    ></span>
                                                </>
                                            ) : (
                                                <>
                                                    <IoPersonAddSharp className="mb-1" /> 
                                                    Create User
                                                </>
                                            )
                                        }
                                    </button>
                            </form>
                        </div>
                    </div>
                </div>
                
                <RoleManagement />

            </div>
        </div>
    )
}

export default Management;