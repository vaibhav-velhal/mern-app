import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";

function DefaultTemplate() {
    return(
        <>
            <header>
                <Navbar />
            </header>
            <main className="main-content">
                <Outlet />
            </main>
        </>
    );
}

export default DefaultTemplate;