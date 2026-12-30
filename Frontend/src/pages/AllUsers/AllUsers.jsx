import { useAuth } from "../../context/AuthContext";
import useDebounce from "../../components/Debounce/useDebounce.js";
import { allUsers, deleteUser } from "./../../services/allUsers/allUsers.api.js";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { IoIosPeople } from "react-icons/io";

function AllUsers() {
    const { token, user: currentUser } = useAuth();
    
    const navigate = useNavigate();

    const [allUsersData, setAllUsersData] = useState([]);
    const [page, setPage] = useState(1);

    // Pagination
    const [totalPages, setTotalPages] = useState(0);
    const [totalUsers, setTotalUsers] = useState(0);

    // Loading
    const [loading, setLoading] = useState(false);


    // ********* Serach Functionality ********* //
    
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch]);

    // **************************************** //

    const limit = 5;
    
    const fetchUsers = async () => {
        try {
            
            setLoading(true);

            const res = await allUsers(token, page, limit, debouncedSearch);

            if(res?.success === true) {
                setAllUsersData(res.usersData);
                setTotalPages(res.totalPages);
                setTotalUsers(res.totalUsers);
            } else {
                console.log(res.msg);
            }

        } catch(error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, [token, page, debouncedSearch]);

    // Handle Next Button
    const handleNextBtn = () => {
        if (page < totalPages) {
            setPage(page + 1);
        }
    };

    // Handle Back Button
    const handleBackBtn = () => {
        if (page > 1) {
            setPage(page - 1);
        }
    }
    

    // Handle Delete user
    const handleDeleteUser = async (userId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete a user?");

        if(confirmDelete) {
            try {
                const res = await deleteUser(userId, token);
                
                if(res?.output?.modifiedCount === 1) {
                    alert(res.msg);
                    if (page > 1 && allUsersData.length === 1) {
                        setPage(page - 1);
                    } else {
                        fetchUsers();
                    }
                } else {
                    alert(res.msg)
                }

            } catch(error) {
                console.log(error);
            }
        }
    }

    // Handle Edit User
    const handleEditUser = async (userId) => {
        navigate(`/editUser/${userId}`);
    }

    return(
        <>
            <div className="container allUsers-page">
                <div className="d-md-flex justify-content-between align-items-end">
                    <div className="title">
                        <h1 className={`mt-3 mb-0
                            ${
                                currentUser.role == "Admin" ? 'admin-heading' : 
                                currentUser.role == "Manager" ? 'manager-heading' :
                                currentUser.role == "User" ? 'user-heading' : null
                            }
                        `}>
                            <IoIosPeople size={50} className="mb-2" /> 	User Management
                        </h1>
                        <h5 className="text-secondary mb-0">View and manage registered accounts</h5>
                    </div>
                    <div className="search-input-box mt-3 mt-md-0">
                        <input
                            id="search-input"
                            name="search-input"
                            type="text"
                            maxLength={30}
                            title="Search user here"
                            className="form-control shadow-sm"
                            placeholder="Search users..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
                <section>
                    <div className="d-flex flex-column justify-content-center mt-3 mt-md-4 table-responsive">
                        <table 
                            className="
                                table 
                                table-bordered 
                                text-center 
                                border 
                                rounded-3 
                                overflow-hidden 
                                shadow-sm 
                                table-hover
                                mb-4"
                        >
                            <thead className="table-primary">
                                <tr>
                                    <th className="p-1 p-md-2" scope="col">Sr. No.</th>
                                    {/* <th className="p-1 p-md-2" scope="col">User ID</th> */}
                                    <th className="p-1 p-md-2" scope="col">First Name</th>
                                    <th className="p-1 p-md-2" scope="col">Last Name</th>
                                    <th className="p-1 p-md-2" scope="col">Email</th>
                                    <th className="p-1 p-md-2" scope="col">Role</th>
                                    <th className="p-1 p-md-2" scope="col">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    loading ? (
                                        <tr>
                                            <td colSpan="6" className="text-center">Data loading...</td>
                                        </tr>
                                    ) : allUsersData.length > 0 ?
                                    allUsersData.map((user, index) => (
                                        <tr key={index + 1}>
                                            <td className="p-1 p-md-2" scope="row">{(page - 1) * limit + index + 1}</td>
                                            {/* <td className="p-1 p-md-2" scope="row">{user._id}</td> */}
                                            <td className="p-1 p-md-2" scope="row">{user.firstName}</td>
                                            <td className="p-1 p-md-2" scope="row">{user.lastName}</td>
                                            <td className="p-1 p-md-2" scope="row">{user.email}</td>
                                            <td className="p-1 p-md-2" scope="row">{user.role.role}</td>
                                            <td className="p-1 p-md-2" scope="row">
                                                <div className="d-flex justify-content-center gap-2">
                                                    {
                                                        (currentUser.role === "Admin" && currentUser.userId !== user._id) &&
                                                        (
                                                            <>
                                                                <button 
                                                                className="btn btn-primary" 
                                                                type="button"
                                                                onClick={() => handleEditUser(user._id)}
                                                                >
                                                                    Edit
                                                                </button>

                                                                <button 
                                                                className="btn btn-danger" 
                                                                type="button"
                                                                onClick={() => handleDeleteUser(user._id)}
                                                                >
                                                                    Delete
                                                                </button>
                                                            </>
                                                        )
                                                    }
                                                    {
                                                        (currentUser.role === "Manager" && user.role.role === "User" ) &&
                                                        (
                                                            <>
                                                                <button 
                                                                className="btn btn-primary" 
                                                                type="button"
                                                                onClick={() => handleEditUser(user._id)}
                                                                >
                                                                    Edit
                                                                </button>
                                                                <button 
                                                                className="btn btn-danger" 
                                                                type="button"
                                                                onClick={() => handleDeleteUser(user._id)}
                                                                >
                                                                    Delete
                                                                </button>
                                                            </>
                                                        )
                                                    }
                                                </div>
                                            </td>
                                        </tr>
                                    )) :
                                    <tr>
                                        <td colSpan="6" className="text-center">No users found</td>
                                    </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                    <div className="text-center">
                        <button 
                            className="btn btn-outline-dark" 
                            type="button" 
                            onClick={handleBackBtn}
                            disabled={page === 1 || loading}
                        >
                            <FaArrowLeft className="me-2 mb-1" /> Back
                        </button>
                        <span className="mx-3">
                            Page {page} of {totalPages}
                        </span>
                        <button 
                            className="btn btn-primary" 
                            type="button"
                            onClick={handleNextBtn}
                            disabled={page >= totalPages || loading}
                        >
                            Next<FaArrowRight className="ms-2 mb-1" />
                        </button>
                    </div>
                </section>
            </div>
        </>
    )
}

export default AllUsers;