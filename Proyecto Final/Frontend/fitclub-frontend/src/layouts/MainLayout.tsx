import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import "./MainLayout.css";

export default function MainLayout() {
    return (
        <div className="layout">
            <Sidebar />
            <div className="main-area">
                <Header />
                <main className="content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
