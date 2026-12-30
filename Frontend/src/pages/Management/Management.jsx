import { useAuth } from "../../context/AuthContext.jsx";

import { registerUser } from "../../services/auth/auth.api.js";
import { getAllRoles, addRole, deleteRole, editRole } from "../../services/roles/roles.api.js";

import { useEffect, useState } from "react";

// Icons
import { IoMdPersonAdd } from "react-icons/io";
import { IoPersonAddSharp } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import { FaRegEye, FaRegEyeSlash, FaPlus } from "react-icons/fa6";
import { MdComputer, MdDeleteOutline } from "react-icons/md";

function Management() {
    
    const { token } = useAuth();

    // Loaders
    const [isRegistering, setIsRegistering] = useState(false);
    const [isAddingRole, setIsAddingRole] = useState(false);
    const [isUpdatingRole, setIsUpdatingRole] = useState(false);
    const [isDeletingRole, setIsDeletingRole] = useState(false);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    
    
    // ********** Handle Registration ********** //
    const handleRegistration = async (event) => {
        event.preventDefault();

        setIsRegistering(true);
        
        const userData = {
            firstName,
            lastName,
            email,
            password,
            role
        };

        try {
            
            const res = await registerUser(token, userData);
    
            if(res.status === true) {
                alert(res.msg);
                
                        setFirstName("");
                        setLastName("");
                        setEmail("");
                        setPassword("");
                        setRole("");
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

    
    // ********* Handle Role Functionality ********** //
    
    const [rolesData, setRolesData] = useState([]);
    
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
    
    // Handle Add Role
    const [newRole, setNewRole] = useState("");
    
    const handleAddRole = async (e) => {
        e.preventDefault();

        setIsAddingRole(true);

        try{
            const res = await addRole(token, newRole);

            if(res?.status === true) {
                alert(res.msg);
                fetchRoles();
                setNewRole("");
            } else {
                alert(res.msg || "Something went wrong");
            }
        } catch(error) {
            alert(error || "Something went wrong");
            console.log(error);
        } finally {
            setIsAddingRole(false);
        }
    }

    // Handle Delete Role Functionality
    const [roleAction, setRoleAction] = useState("view");

    const handleDeleteRole = async () => {
        const confirmDeleteRole = window.confirm("Are you sure you want to delete this role?");

        try {
            if(confirmDeleteRole) {
                if (!role) {
                    alert("Please select a role");
                    return;
                }

                setIsDeletingRole(true);
                
                const res = await deleteRole(token, role);
    
                if(res?.output?.modifiedCount === 1) {
                    alert(res.msg);
                    setRole("");
                    setRoleAction("view")
                    fetchRoles();
                } else {
                    alert(res.msg);
                }
            }
        } catch(error) {
            console.log(error);
        } finally {
            setIsDeletingRole(false);
        }
    }
    
    // Handle Cancel Button
    const handleCancelBtn = () => {
        const confirmCancel = window.confirm("Are you sure you want to cancel?");

        if(confirmCancel) {
            setRoleAction("view");
        }
    }

    // Handle Edit Role //

    const handleEditRole = async () => {
        try {
            if (!role) {
                alert("Please select a role");
                return;
            }
            setIsUpdatingRole(true);
            
            const res = await editRole(token, role, newRole);

            if(res?.output?.modifiedCount === 1) {
                alert(res.msg);
                setRole("");
                setRoleAction("view");
                fetchRoles();
            } else {
                alert(res.msg);
            }
        } catch(error) {
            console.log(error);
        } finally {
            setIsUpdatingRole(false);
        }
    }

    // Select role
    const selectRole = (
        <select 
            id="select-role" name="select-role"
            className="btn border-dark border-opacity-50"
            value={role} 
            onChange={ (e) => setRole(e.target.value) }
        >
            <option value="" disabled>Select</option>
            {
                rolesData.map((userRole) => (
                    <option key={userRole._id} id={userRole._id} name={userRole.role} value={userRole._id} >{userRole.role}</option>
                ))
            }
        </select>
    )

    return(
        <>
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
                                            { selectRole }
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
                                                role === "" || isRegistering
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
                    
                    <div className="col-12 col-md-6">
                        <div className="card bg-light bg-opacity-50 shadow p-4 rounded-5 h-100">
                            <div className="card-header-data text-center">
                                <h2 className="admin-heading mb-0"><MdComputer className="mb-1 me-1" />Role Management</h2>
                                <h5 className="text-secondary m-0">Create and manage application roles</h5>
                            </div>
                            <hr />
                            <div className="card-body p-2 pt-0 p-md-3 pt-md-0">
                                
                                {
                                    roleAction === "delete" ? 
                                    (
                                        <>
                                            <div 
                                                className="
                                                    get-all-roles 
                                                    d-lg-flex
                                                    gap-3
                                                    justify-content-center
                                                    align-items-center
                                                    border
                                                    border-secondary
                                                    border-opacity-50
                                                    p-3
                                                    mt-3
                                                    rounded-3"
                                            >
                                                <h5 className="mb-0">Select a role to delete:</h5>
                                                { selectRole }
                                            </div>
                                            <div className="d-flex justify-content-center gap-2 mt-3">
                                                <button type="button" 
                                                    className="btn btn-danger"
                                                    onClick={handleDeleteRole}
                                                    disabled={role === "" || isDeletingRole}
                                                >
                                                    {
                                                        isDeletingRole ? (
                                                            <>
                                                                <span
                                                                    className="spinner-border spinner-border-sm"
                                                                    role="status"
                                                                    aria-hidden="true"
                                                                ></span>
                                                            </>
                                                        ) : (
                                                            'Delete Role'
                                                        )
                                                    }
                                                </button>
                                                <button type="button" 
                                                    className="btn btn-secondary"
                                                    onClick={handleCancelBtn}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </>
                                    ) : roleAction === "edit" ?
                                    (
                                        <>
                                            <div 
                                                className="
                                                    get-all-roles 
                                                    d-flex
                                                    flex-column
                                                    flex-md-row
                                                    gap-3
                                                    justify-content-center
                                                    align-items-center
                                                    border
                                                    border-secondary
                                                    border-opacity-50
                                                    p-3
                                                    mt-3
                                                    rounded-3"
                                            >
                                                <h5 className="mb-0">Select a role to edit:</h5>
                                                { selectRole }
                                            </div>

                                            <label htmlFor="userRole" className="form-label fw-semibold mb-0 me-1 mt-3">New role name:</label>
                                            <input 
                                                type="text" 
                                                id="userRole"
                                                className="form-control"
                                                name="userRole"
                                                placeholder="User Role"
                                                title="The role must be 2 to 20 characters."
                                                minLength={2}
                                                maxLength={20}
                                                pattern="[A-Za-z ]+"
                                                value={newRole}
                                                onChange={(e) => setNewRole(e.target.value)}
                                                required
                                            />

                                            <div className="d-md-flex justify-content-center gap-3 mt-3">
                                                <button className="btn btn-primary me-2 me-md-0"
                                                    type="button" onClick={handleEditRole} disabled={newRole === "" || isUpdatingRole}
                                                >
                                                    {
                                                        isUpdatingRole ? (
                                                            <>
                                                                <span
                                                                    className="spinner-border spinner-border-sm"
                                                                    role="status"
                                                                    aria-hidden="true"
                                                                ></span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FaPlus className="mb-1" /> Update Role
                                                            </>
                                                        )
                                                    }
                                                </button>
                                                <button type="button" 
                                                    className="btn btn-secondary"
                                                    onClick={handleCancelBtn}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </>
                                    ) :
                                    (
                                        <>
                                            <div 
                                                className="
                                                    get-all-roles 
                                                    d-flex
                                                    flex-column
                                                    flex-md-row
                                                    gap-3
                                                    justify-content-center
                                                    align-items-center
                                                    border
                                                    border-secondary
                                                    border-opacity-50
                                                    p-3
                                                    rounded-3"
                                            >
                                                <h5 className="mb-0">Existing roles:</h5>
                                                <select 
                                                    id="select-role" name="select-role"
                                                    className="btn border-dark border-opacity-50"
                                                    value={role} 
                                                    onChange={ (e) => setRole(e.target.value) }
                                                >
                                                    {
                                                        rolesData.map((userRole) => (
                                                            <option key={userRole._id} id={userRole._id} name={userRole.role} value={userRole._id} >{userRole.role}</option>
                                                        ))
                                                    }
                                                </select>
                                            </div>

                                            <div className="add-role border border-secondary border-opacity-50 p-3 mt-3 rounded-3">
                                                <h4 className="text-center mb-3">Add Role</h4>

                                                    <div className="userRole-input d-flex flex-column flex-md-row justify-content-center align-items-center">
                                                        <label htmlFor="userRole" className="form-label fw-semibold mb-0 me-1">Role:</label>
                                                        <input 
                                                            type="text" 
                                                            id="userRole"
                                                            className="form-control"
                                                            name="userRole"
                                                            placeholder="User Role"
                                                            title="The role must be 2 to 20 characters."
                                                            minLength={2}
                                                            maxLength={20}
                                                            pattern="[A-Za-z ]+"
                                                            value={newRole}
                                                            onChange={(e) => setNewRole(e.target.value)}
                                                            required
                                                        />

                                                        <button className="btn btn-primary w-100 ms-0 ms-md-3 mt-2 mt-md-0" type="button"
                                                            onClick={handleAddRole} disabled={newRole === "" || isAddingRole}
                                                        >
                                                            {
                                                                isAddingRole ? (
                                                                    <>
                                                                        <span
                                                                            className="spinner-border spinner-border-sm"
                                                                            role="status"
                                                                            aria-hidden="true"
                                                                        ></span>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <FaPlus className="mb-1" /> Add Role
                                                                    </>
                                                                )
                                                            }
                                                        </button>
                                                    </div>
                                            </div>
                                            <div className="d-md-flex justify-content-center gap-3 mt-3">
                                                <button 
                                                    className="btn btn-outline-primary px-2 px-md-3 me-2 me-md-0" 
                                                    type="button" onClick={ ()=> setRoleAction("edit") }
                                                >
                                                    <FaEdit className="mb-1" /> Edit Role
                                                </button>
                                                <button 
                                                    className="btn btn-danger px-2 px-md-3" type="button" 
                                                    onClick={ ()=> setRoleAction("delete") }
                                                >
                                                    <MdDeleteOutline size={19} className="mb-1" />Delete Role
                                                </button>
                                            </div>
                                        </>
                                    )
                                }
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Management;