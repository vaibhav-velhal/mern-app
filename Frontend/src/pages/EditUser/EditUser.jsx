import { useAuth } from "../../context/AuthContext";

import { singleUser, editUser } from "./../../services/allUsers/allUsers.api.js";
import { getAllRoles } from "../../services/roles/roles.api.js";

import { useEffect, useState } from "react";

// Icons
import { FaRegEye, FaRegEyeSlash, FaArrowLeft } from "react-icons/fa6";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdPersonAdd } from "react-icons/io";

function EditUser() {
    const { token, user } = useAuth();

    const navigate = useNavigate();
    const { userId } = useParams();

    // Loader
    const [isUpdating, setIsUpdating] = useState(false);
    
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState(""); // For current role which has string

    const [newRole, setNewRole] = useState(""); // For new role which we send to server as ID

    const [showPassword, setShowPassword] = useState(false);

    function togglePasswordVisibility() {
        setShowPassword(!showPassword);
    }
    
    // Get user details
    useEffect(function(){
        const getUserDetails = async () => {
            try{
                const res = await singleUser(userId, token);
                
                setFirstName(res.firstName);
                setLastName(res.lastName);
                setEmail(res.email);
                setRole(res.role.role);

            } catch(error) {
                console.log(error);
            }
        }

        getUserDetails();
    }, [token, userId]);

    // Handle update
    const handleUpdate = async (event) => {
        event.preventDefault();
        setIsUpdating(true);
        
        try {
            
            const res = await editUser(token, userId, 
                firstName,
                lastName,
                email,
                password,
                newRole
            );
    
            if(res?.output?.modifiedCount === 1) {
                alert(res.msg);
                setFirstName("");
                setLastName("");
                setEmail("");
                setPassword("");
                setRole("");

                navigate("/allUsers");
            } else {
                alert(res.msg);
            }
    
        } catch (error) {
            console.log(error);
        } finally {
            setIsUpdating(false);
        }
    }

    // Handle Cancel Button
    const handleCancelBtn = () => {
        const confirmCancel = window.confirm("Are you sure you want to cancel?");

        if(confirmCancel){
            navigate("/allUsers");
        }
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


    return(
        <>
            <div className="container editUser-page">
                <div className="row">
                    <div className="col-12 text-center mt-auto my-3 my-md-0 col-md-4">
                        <IoMdPersonAdd className="person-icon mb-2" size={60} />
                        <h1 className="w-auto">Edit User</h1>
                        <h4 className="text-secondary">Update user account information</h4>
                    </div>

                    <div className="col-12 col-md-8">
                        <section>
                            <div className="d-flex justify-content-center align-items-center">
                                <div className="card bg-light bg-opacity-50 border-0 rounded-4 shadow">
                                    <div className="card-body p-4 p-md-5">
                                        
                                        <section>
                                            <form method="post" onSubmit={handleUpdate}>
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
                                                {
                                                    user.role === "Admin" ?
                                                    (
                                                        <div className="select-role d-flex align-items-center gap-2 mb-3">
                                                            <label htmlFor="select-role" className="form-label m-0">Select Role :</label>
                                                            <select 
                                                                id="select-role" name="select-role"
                                                                className="btn border-dark border-opacity-50"
                                                                value={newRole}
                                                                onChange={ (e) => setNewRole(e.target.value) }
                                                            >
                                                                <option value="" disabled>Select</option>
                                                                {
                                                                    rolesData.map((userRole) => (
                                                                        <option key={userRole._id} id={userRole._id} name={userRole.role} value={userRole._id} >{userRole.role}</option>
                                                                    ))
                                                                }
                                                            </select>
                                                        </div>
                                                    ) : null
                                                }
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
                                                
                                                <div className="password-input mb-3">
                                                    <label htmlFor="password" className="form-label">Password:</label>
                                                    <div className="input-box d-flex">
                                                        <input
                                                            type={showPassword ? "text" : "password"}
                                                            id="password"
                                                            className="form-control" 
                                                            name="password"
                                                            placeholder="Leave blank to keep current password"
                                                            title="Password must be 8-20 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
                                                            minLength={8} maxLength={12}
                                                            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,12}"
                                                            value={password}
                                                            onChange={(e) => setPassword(e.target.value)}
                                                        />
                                                        <button className="input-group-text" type="button" onClick={togglePasswordVisibility}>
                                                            {
                                                                showPassword ? <FaRegEye /> : <FaRegEyeSlash />
                                                            }
                                                        </button>
                                                    </div>
                                                </div>
                                                
                                                <div className={`d-flex ${user.role === "Admin" ? 'gap-1 gap-md-5 mx-md-4' : 'gap-2 gap-md-5 mx-md-5' } mt-4`}>
                                                    <button 
                                                        className="btn btn-outline-secondary w-md-100" 
                                                        type="button"
                                                        onClick={handleCancelBtn}
                                                    >
                                                    <FaArrowLeft className="me-2 mb-1" />Cancel
                                                    </button>
                                                    <button 
                                                        className="btn btn-primary w-md-100" 
                                                        type="submit" disabled={isUpdating}
                                                    >
                                                        {
                                                            isUpdating ? (
                                                                <>
                                                                    <span
                                                                        className="spinner-border spinner-border-sm"
                                                                        role="status"
                                                                        aria-hidden="true"
                                                                    ></span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <IoMdPersonAdd className="mb-1 me-2" />Save Changes
                                                                </>
                                                            )
                                                        }
                                                    </button>
                                                </div>
                                            </form>
                                        </section>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                    
                    
                    
                </div>
            </div>
        </>
    );
}

export default EditUser;