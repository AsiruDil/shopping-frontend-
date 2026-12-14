import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import OrderPage from "./orderPage";
import UserDetailsPage from "./userDetailsPage";
import { useState } from "react";

export default function ProfilePage(){
    const [isLogoutOpen, setIsLogoutOpen] = useState(false)

    const navigate=useNavigate()
    const location=useLocation()

    function hadnleLogout(){
        localStorage.removeItem("token");
        navigate("/")
    }

    const linkClass = (path) =>
        `block px-3 py-2.5 rounded text-[11px] font-semibold tracking-widest uppercase transition-colors ${
            location.pathname === path
                ? "bg-primary/60 text-accent shadow-sm"
                : "text-secondary/70 hover:text-accent"
        }`;

    return(
        <div className="w-full min-h-full bg-primary">
            <div className="max-w-7xl mx-auto px-4 md:px-10 py-8 flex flex-col md:flex-row gap-6">

                {/* Sidebar */}
                <aside className="w-full md:w-[260px] shrink-0 self-start bg-white rounded-xl border border-black/5 p-4">
                    <h2 className="px-3 pb-3 mb-3 border-b border-black/5 font-heading font-medium text-lg text-secondary">
                        My Account
                    </h2>
                    <nav className="flex flex-col gap-1">
                        <Link to="/profile" className={linkClass("/profile")}>Profile</Link>
                        <Link to="/profile/orders" className={linkClass("/profile/orders")}>Order History</Link>
                       <button
                        type="button"
                        onClick={() => setIsLogoutOpen(true)}
                        className="text-left px-3 py-2.5 rounded text-[11px] font-semibold tracking-widest uppercase text-secondary/70 hover:text-accent transition-colors cursor-pointer"
                    >
                        Sign Out
                    </button>   
                    </nav>
                </aside>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <Routes>
                        <Route path="/orders" element={<OrderPage/>}/>
                        <Route path="/" element={<UserDetailsPage/>}/>
                    </Routes>
                </div>

            </div>

            {isLogoutOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-secondary/40 px-4">
                    <div className="w-full max-w-sm bg-white rounded-xl overflow-hidden border border-black/5 shadow-lg">

                        <div className="bg-peach px-6 py-5">
                            <h3 className="font-heading font-medium text-xl text-secondary">Sign Out</h3>
                        </div>

                        <div className="px-6 py-5">
                            <p className="text-sm text-secondary/80">
                                Are you sure you want to sign out of your account?
                            </p>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsLogoutOpen(false)}
                                    className="cursor-pointer h-10 px-5 rounded border border-secondary/15 bg-white text-xs font-bold tracking-wider uppercase text-secondary hover:bg-secondary/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsLogoutOpen(false)
                                        hadnleLogout()
                                    }}
                                    className="cursor-pointer h-10 px-5 rounded bg-accent text-white text-xs font-bold tracking-wider uppercase transition hover:opacity-90"
                                >
                                    Yes, Sign Out
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    )
}