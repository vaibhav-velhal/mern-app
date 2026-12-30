import { useAuth } from "../../context/AuthContext";

import { loginUser } from "./../../services/auth/auth.api.js";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { CiLogin } from "react-icons/ci";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { TbBrandReact } from "react-icons/tb";

function Login() {
    const navigate = useNavigate();

    const { login } = useAuth();

    // Loader
    const [isLogging, setIsLogging] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();

        setIsLogging(true);

        try {
            const res = await loginUser(email, password);

            if(res.token){
                login(res.token);

                setEmail("");
                setPassword("");

                alert("Login successful");
                navigate("/home");
            }else{
                alert(res.msg || "Login failed");
            }
        } catch(error) {
            if (!navigator.onLine) {
                alert("Please check your internet connection");
            } else {
                alert(error.message || "Login failed");
                console.error("Login failed:", error);
            }
        } finally {
            setIsLogging(false);
        }
    }

    function togglePasswordVisibility() {
        setShowPassword(!showPassword);
    }

    return(
        <main>
            <div className="login-page">
                <div className="row justify-content-end m-0 pe-md-5 me-md-5">
                    <div className="col-12 col-md-6 col-lg-3 mt-auto mt-md-0 mb-4 mb-md-0 brand-desc text-center">
                        <TbBrandReact size={60} className="text-primary"  />
                        <h1 className="text-primary ms-2">MERN APP</h1>
                        <h5 className="text-secondary">Build | Learn | Grow</h5>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 login-card">
                        <div className="card border-0 bg-light bg-opacity-25 shadow rounded-5">
                            <div className="card-body m-3 m-md-0 p-4 p-md-5">

                                <h1 className="text-center text-primary">Welcome Back!</h1>
                                <h5 className="text-center text-secondary mb-4">Login to your account</h5>

                                <form method="post" onSubmit={handleLogin}>
                                    <div className="email-input mb-3">
                                        <input 
                                            type="email" 
                                            id="email"
                                            className="form-control bg-transparent" 
                                            name="email"
                                            placeholder="Email Address"
                                            title="Enter your valid email"
                                            maxLength={30}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="password-input d-flex">
                                        {/* <label htmlFor="password" className="form-label">Password:</label> */}
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            id="password"
                                            className="form-control bg-transparent"
                                            name="password"
                                            placeholder="Password"
                                            title="Password must be 8-20 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
                                            minLength={8} maxLength={12}
                                            value={password}
                                            onChange={(e)=>setPassword(e.target.value)}
                                            required
                                        />
                                        <button className="input-group-text bg-transparent" type="button" onClick={togglePasswordVisibility}>
                                            {
                                                showPassword ? <FaRegEye /> : <FaRegEyeSlash />
                                            }
                                        </button>
                                    </div>
                                    
                                    <br />
                                    <button className="btn btn-primary w-100" disabled={email === "" || password === "" || isLogging}>
                                        {
                                            isLogging ? (
                                                <>
                                                    <span
                                                        className="spinner-border spinner-border-sm"
                                                        role="status"
                                                        aria-hidden="true"
                                                    ></span>
                                                </>
                                            ) : (
                                                <>
                                                    <CiLogin size={20} className="mb-1" /> Login
                                                </>
                                            )
                                        }
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Login;