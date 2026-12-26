import { useAuth } from "../../context/AuthContext";
import { userDetails, editProfile, deleteProfile } from "./../../services/user/user.api.js";

// Hooks
import { useEffect, useState } from "react";

// Icons
import { IoPersonSharp } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import { FaRegIdCard, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { TbLockPassword } from "react-icons/tb";
import { MdComputer, MdDeleteOutline } from "react-icons/md";

function Home() {
    
    const { token, user: currentUser, logout } = useAuth();

    const [editState, setEditState] = useState(false);
    
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const fetchUser = async () => {
        try {
            const res = await userDetails(token);

            setFirstName(res.firstName);            
            setLastName(res.lastName);            
            setEmail(res.email);
            setRole(res.role);        

        } catch(error) {
            console.log(error);
        }
    }
    
    useEffect(() => {
        fetchUser();
    }, [token]);

    // Handle Cancel Button
    const handleCancelBtn = () => {
        const confirmCancel = window.confirm("Are you sure you want to cancel?");

        if(confirmCancel) {
            setEditState(false)
        }
    }

    // Toggle password visibility
    function togglePasswordVisibility() {
        setShowPassword(!showPassword);
    }

    // Handle Save Button
    const handleSaveBtn = async () => {
        const userData = {
            firstName,
            lastName,
            email,
            password,
            role
        }

        try {
            const res = await editProfile(token, userData);
    
            if(res?.output?.modifiedCount === 1) {
                alert(res.msg);
                setEditState(false);
            } else {
                alert(res.msg);
            }
        } catch (error) {
            console.log(error);
        }
    }

    // Handle Delete Button
    const handleDeleteProfile = async () => {
        const confirmDelete = window.confirm("Are you sure you want to delete your profile?");

        if(confirmDelete) {
            try {
                const res = await deleteProfile(token, currentUser.userId);
    
                if(res?.output?.modifiedCount === 1) {
                    logout();
                    alert(res.msg);
                } else {
                    alert(res.msg);
                }
            } catch(error) {
                console.log(error);
            }
        }
    }
    
    return(
        <div className="home-page">
            <div className="container pt-5">
                <h1 className={`
                        ${
                            currentUser.role == "Admin" ? 'admin-heading' : 
                            currentUser.role == "Manager" ? 'manager-heading' :
                            currentUser.role == "User" ? 'user-heading' : null
                        }
                    `}>
                    Welcome to 
                    {
                        (currentUser.role === "Admin") && " Admin "
                    }
                    {
                        (currentUser.role === "Manager") && " Manager "
                    }
                    {
                        (currentUser.role === "User") && " User "
                    }
                    Dashboard!
                </h1>
                <h4 className="mb-4 text-secondary">Hello, {firstName || "Guest"} {lastName}</h4>

                <section>
                    <div className="card bg-light bg-opacity-75 rounded-4">
                        <div className="card-header-data m-3 mb-0 d-md-flex justify-content-between align-items-center">
                            <h5 className="card-header-text fw-bold m-md-0">
                                <IoPersonSharp className="text-primary mb-2 me-2" />
                                User details
                            </h5>
                            {
                                editState ?
                                (
                                    <div className="d-flex gap-2">
                                        <button type="button" 
                                            className="btn btn-success"
                                            onClick={handleSaveBtn}
                                        >
                                            Save
                                        </button>
                                        <button type="button" 
                                            className="btn btn-secondary"
                                            onClick={handleCancelBtn}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ) :
                                (
                                    <div className="card-btn-section d-flex gap-2">
                                        <button 
                                            className="btn btn-outline-primary px-2 px-md-3" 
                                            type="button" onClick={() => setEditState(!editState)}
                                        >
                                            <FaEdit className="mb-1" /> Edit Profile
                                        </button>
                                        <button 
                                            className="btn btn-danger px-2 px-md-3" type="button"
                                            onClick={handleDeleteProfile}
                                        >
                                            <MdDeleteOutline size={19} className="mb-1" />Delete Profile
                                        </button>
                                    </div>
                                )
                            }
                        </div>
                        <hr className="mx-3 mb-0" />
                        <div className="card-body">
                            <div className="row px-3">
                                {/* First Row */}
                                <div className="col-12 d-flex justify-content-between">
                                    <div className="col-4">
                                        <p className="m-0"><FaRegIdCard className="text-primary mb-1 mx-1" />ID:</p>
                                    </div>
                                    <div className="col-8">
                                        <p className="m-0">{currentUser.userId || "000"}</p>
                                    </div>
                                </div>

                                <hr className="my-2 w-75" />

                                {/* Second Row */}
                                <div className="col-12 d-flex justify-content-between">
                                    <div className="col-4">
                                        <p className="m-0"><IoPersonSharp className="text-primary mb-2 me-1" />Name:</p>
                                    </div>
                                    <div className="col-8">
                                        {
                                            editState ?
                                            (
                                                <div className="fullName d-md-flex gap-md-2">
                                                    <div className="firstName-input">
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
                                                    
                                                    <div className="lastName-input">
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
                                            ) :
                                            <p className="m-0">{firstName || "Guest"} {lastName}</p>
                                        }
                                    </div>
                                </div>

                                <hr className="my-2 w-75" />

                                {/* Third Row */}
                                <div className="col-12 d-flex justify-content-between">
                                    <div className="col-4">
                                        <p className="m-0"><HiOutlineMail className="text-primary mb-1 me-1" />Email:</p>
                                    </div>
                                    <div className="col-8">
                                        {
                                            editState ?
                                            (
                                                <div className="email-input">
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
                                            ) :
                                            <p className="m-0">{email || "abc@gmail.com"}</p>
                                        }
                                    </div>
                                </div>

                                <hr className="my-2 w-75" />

                                {
                                    editState ?
                                    (   
                                        <>
                                        {/* Fourth Row */}
                                            <div className="col-12 d-flex justify-content-between">
                                                <div className="col-4">
                                                    <p className="m-0"><TbLockPassword className="text-primary mb-1 me-1" />Password:</p>
                                                </div>
                                                <div className="col-8">
                                                    {
                                                        editState ?
                                                        (
                                                            <div className="password-input d-flex">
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
                                                        ) :
                                                        <p className="m-0">{email || "abc@gmail.com"}</p>
                                                    }
                                                </div>
                                            </div>
            
                                            <hr className="my-2 w-75" />
                                        </>
                                    ) : null
                                }

                                {/* Fifth Row */}
                                <div className="col-12 d-flex justify-content-between">
                                    <div className="col-4">
                                        <p><MdComputer className="text-primary mb-1 me-1" />Role:</p>
                                    </div>
                                    <div className="col-8">
                                        {
                                            currentUser.role === "Admin" && editState ?
                                            (
                                                <div className="select-role d-flex align-items-center gap-2 mb-3">
                                                    <label htmlFor="select-role" className="form-label m-0">Select Role :</label>
                                                    <select 
                                                        id="select-role" name="select-role"
                                                        className="btn btn-outline-dark"
                                                        value={role} 
                                                        onChange={ (e) => setRole(e.target.value) }
                                                    >
                                                        <option id="" name="" value="" disabled>Select</option>
                                                        <option id="Admin" name="Admin" value="Admin">Admin</option>
                                                        <option id="Manager" name="Manager" value="Manager">Manager</option>
                                                        <option id="User" name="User" value="User">User</option>
                                                    </select>
                                                </div>
                                            ) : 
                                            <p>{currentUser.role || "N/A"}</p>
                                        }
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </ div>
    )
}

export default Home;