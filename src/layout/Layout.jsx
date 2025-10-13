import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import Footer from "./Footer";

function Layout() {

    return (
        <>
            <Header />

            <div className="min-h-[84vh]">
                <Outlet />
            </div>

            <Footer />
        </>
    )
}

export default Layout