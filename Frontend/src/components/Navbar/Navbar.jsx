import { useAuth } from "../../context/AuthContext";

import { NavLink, useNavigate } from "react-router-dom";

import { IoMdLogOut, IoIosPeople, IoMdPersonAdd } from "react-icons/io";
import { TbBrandReact } from "react-icons/tb";
import { IoHome } from "react-icons/io5";

function Navbar() {
    const { user, logout } = useAuth();
    
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            logout();
            navigate("/");
        }
    }

    return(
        <nav className={`navbar 
                ${
                    user?.role == "Admin" ? 'admin-nav' : 
                    user?.role == "Manager" ? 'manager-nav' :
                    user?.role == "User" ? 'user-nav' : null
                } navbar-expand-lg navbar-dark`
        }>
            <div className="container">
                <NavLink className="navbar-brand fw-semibold" to="/home"><TbBrandReact size={30} className="text-info mb-1 me-1" />MERN App</NavLink>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav mx-auto gap-md-2">
                        {
                            (user?.role === "Admin" || user?.role === "Manager" || user?.role === "User") && 
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/home"><IoHome size={17} className="mb-1 me-1" />Home</NavLink>
                            </li>
                        }
                        {
                            (user?.role === "Admin" || user?.role === "Manager") &&
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/allUsers"><IoIosPeople size={25} className="mb-1 me-1" />All Users</NavLink>
                            </li>
                        }
                        {
                            (user?.role === "Admin") &&
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/management"><IoMdPersonAdd size={19} className="mb-1 me-1" />Management</NavLink>
                            </li>
                        }
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item logout-btn">
                            <button 
                                className="btn btn-outline-light" 
                                type="button" 
                                onClick={() => handleLogout()}
                            >
                                <IoMdLogOut size={19} className="mb-1 me-1" />
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;