import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";

import DefaultTemplate from "./DefaultTemplate.jsx";

import Management from "./pages/Management/Management.jsx";
import Login from "./pages/Login/Login.jsx";
import Home from "./pages/Home/Home.jsx";
import AllUsers from "./pages/AllUsers/AllUsers.jsx";
import EditUser from "./pages/EditUser/EditUser.jsx";

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Login />} />

          <Route element={<DefaultTemplate />}>

            <Route 
              path="/home" 
              element={
                <ProtectedRoute allowedRoles={["Admin", "Manager", "User"]}>
                  <Home />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/allUsers"
              element={
                <ProtectedRoute allowedRoles={["Admin", "Manager"]}>
                  <AllUsers />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/editUser/:userId"
              element={
                <ProtectedRoute allowedRoles={["Admin", "Manager"]}>
                  <EditUser />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/management"
              element={
                <ProtectedRoute allowedRoles={["Admin"]}>
                  <Management />
                </ProtectedRoute>
              } 
            />
          </Route>
          <Route 
            path="*" 
            element={
              <div className="text-center">
                <h2 className="mt-3">404 - No page found</h2>
                <p className="mt-2">Return to<Link to="/"> Login</Link></p>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App