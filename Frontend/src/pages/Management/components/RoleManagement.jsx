import { useAuth } from "./../../../context/AuthContext.jsx";
import { getAllRoles, addRole, deleteRole, editRole } from "./../../../services/roles/roles.api.js";

import { useState, useEffect } from "react";

// Icons
import { FaEdit } from "react-icons/fa";
import { MdComputer, MdDeleteOutline } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";


function RoleManagement() {

    const { token } = useAuth();
    
    const [rolesData, setRolesData] = useState([]);

    const [isAddingRole, setIsAddingRole] = useState(false);
    const [isUpdatingRole, setIsUpdatingRole] = useState(false);
    const [isDeletingRole, setIsDeletingRole] = useState(false);
    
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
    const [selectedManageRole, setSelectedManageRole] = useState(""); // Select role to edit/delete it
    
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
            alert(error.message || "Something went wrong");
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
                if (!selectedManageRole) {
                    alert("Please select a role");
                    return;
                }

                setIsDeletingRole(true);
                
                const res = await deleteRole(token, selectedManageRole);
    
                if(res?.output?.modifiedCount === 1) {
                    alert(res.msg);
                    setSelectedManageRole("");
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
    
    // Handle Edit Role //
    const [newRole, setNewRole] = useState("");

    const handleEditRole = async () => {
        setIsUpdatingRole(true);
        
        try {
            if (!selectedManageRole) {
                alert("Please select a role");
                return;
            }
            
            const res = await editRole(token, selectedManageRole, newRole);

            if(res?.output?.modifiedCount === 1) {
                alert(res.msg);

                setSelectedManageRole("");
                setNewRole("");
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
            value={selectedManageRole} 
            onChange={ (e) => setSelectedManageRole(e.target.value) }
        >
            <option value="" disabled>Select</option>
            {
                rolesData.map((userRole) => (
                    <option key={userRole._id} id={userRole._id} name={userRole.role} value={userRole._id} >{userRole.role}</option>
                ))
            }
        </select>
    )
    
    // Handle Cancel Button
    const handleCancelBtn = () => {
        const confirmCancel = window.confirm("Are you sure you want to cancel?");

        if(confirmCancel) {
            setNewRole("");
            setRoleAction("view");
        }
    }
    
    return (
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
                                        disabled={selectedManageRole === "" || isDeletingRole}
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
                                        type="button" onClick={handleEditRole} disabled={selectedManageRole === "" || isUpdatingRole}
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
                                        value={selectedManageRole} 
                                        onChange={ (e) => setSelectedManageRole(e.target.value) }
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
    )
}

export default RoleManagement;