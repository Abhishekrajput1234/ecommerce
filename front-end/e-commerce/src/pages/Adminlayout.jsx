
import Adminsidebar from "../components/Adminsidebar";
import { Outlet } from "react-router-dom";

export default function Adminlayout() {

    return (

        <div className="flex min-h-screen bg-gray-100">

            {/* Sidebar */}
            <Adminsidebar />

            {/* Main Content */}
            <div className="flex-1 min-w-0 p-6">

                <Outlet />

            </div>

        </div>

    );

}
