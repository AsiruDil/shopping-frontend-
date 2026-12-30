import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
    FiGrid, FiShoppingCart, FiPackage, FiUsers, FiZap, FiStar,
    FiSearch, FiPlus, FiShoppingBag, FiExternalLink,
    FiUser,
} from "react-icons/fi";
import AdminProductPage from "./admin/AdminProductPage";
import AdminAddProductPage from "./admin/AdminAddProductPage";
import AdminEditProductPage from "./admin/AdminEditProductPage";
import AdminOrdersPage from "./admin/AdminOrderPage";
import AdminUserPage from "./admin/AdminUserPage";
import AdminReviewPage from "./admin/adminReviewPage";
import AdminOverviewPage from "./admin/AdminOverviewPage";
import { useEffect, useState } from "react";
import UserDetailsPage from "./userDetailsPage";
import api from "../utils/api";



export default function AdminPage() {

    const [isModalOpen,setIsModalOpen]=useState(false)
    const [user, setUser] = useState(null);
    const navigate=useNavigate();
    const location = useLocation();



useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    api.get("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
    })
        .then((response) => setUser(response.data))
        .catch((error) => console.log(error));
}, []);

const navClass = (path) => {
    const isActive =
        path === "/admin"
            ? location.pathname === "/admin"
            : location.pathname.startsWith(path);

    return `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        isActive
            ? "bg-accent/10 text-accent"
            : "text-secondary/70 hover:bg-accent/10 hover:text-accent"
    }`;
};

function handleLogout(){
    localStorage.removeItem("token")
    navigate("/");
}
    return (
        <div className="w-full h-screen flex bg-primary font-sans text-secondary">

            {/* Sidebar */}
            <aside className="w-[260px] h-full bg-white border-r border-secondary/10 flex flex-col">
                <div className="h-16 px-5 flex items-center justify-between border-b  border-secondary/10">
                                <div>
                    <Link to="/admin" className="flex flex-col items-start">
                        <span className="font-heading font-semibold text-lg tracking-widest leading-none">
                            AURELIA
                        </span>

                        <span className="text-[9px] tracking-[0.3em] text-accent mt-1">
                            MARKET
                        </span>
                    </Link>
                </div>
                    <span className="text-[11px] font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                        Admin
                    </span>
                </div>

              <nav className="flex-1 p-4 flex flex-col gap-1">
                <Link to="/admin" className={navClass("/admin")}><FiGrid /> Overview</Link>
                <Link to="/admin/products" className={navClass("/admin/products")}><FiPackage /> Products</Link>
                <Link to="/admin/orders" className={navClass("/admin/orders")}><FiShoppingCart /> Orders</Link>
                <Link to="/admin/customers" className={navClass("/admin/customers")}><FiUsers /> Customers</Link>
                <Link to="/admin/reviews" className={navClass("/admin/reviews")}><FiStar /> Reviews</Link>
            </nav>

                <div className="p-4 border-t border-secondary/10">
                    <button onClick={()=>{
                        setIsModalOpen(true)
                    }}
                       
                        className="flex w-full items-center justify-center gap-2 py-2.5 rounded-lg border border-secondary/10 bg-primary text-sm font-medium hover:bg-secondary/5"
                    >
                         Sign Out
                    </button>
                </div>
            </aside>

            {/* Right side */}
            <div className="flex-1 min-w-0 h-full flex flex-col">

                {/* Header */}
                <header className="h-16 bg-white border-b border-secondary/10 px-6 flex items-center justify-end ">
                   

                    <div className="flex items-center gap-4 mr-5">
                       <Link
                            to="/admin/profile"
                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-accent/10"
                        >
                            {user?.image ? (
                                <img
                                    src={user.image}
                                    alt={user.firstName}
                                    referrerPolicy="no-referrer"
                                    className="w-9 h-9 rounded-full object-cover"
                                />
                            ) : (
                                <span className="w-9 h-9 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                                    <FiUser />
                                </span>
                            )}
                            <div className="leading-tight">
                                <p className="text-sm font-semibold">
                                    {user ? `${user.firstName} ${user.lastName}` : "My Profile"}
                                </p>
                                <p className="text-[11px] text-secondary/60">Admin</p>
                            </div>
                        </Link>

                       
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <Routes>
                        <Route path="/" element={<AdminOverviewPage/>} />
                        <Route path="/products" element={<AdminProductPage/>} />
                        <Route path="/orders" element={<AdminOrdersPage/>} />
                        <Route path="/customers" element={<AdminUserPage/>} />
    
                        <Route path="/reviews" element={<AdminReviewPage/>} />
                        <Route path="/addProducts" element={<AdminAddProductPage/>}/>
                        <Route path="/edit-product" element={<AdminEditProductPage/>}/>
                       <Route
                                path="/profile"
                                element={
                                    <div className="w-full max-w-3xl mx-auto">
                                        <UserDetailsPage/>
                                    </div>
                                }
                            />
                    </Routes>
                </main>
            </div>
       {isModalOpen && (
	<div className="fixed top-0 left-0 w-screen h-screen z-50 bg-secondary/40 backdrop-blur-sm flex justify-center items-center p-4">
		<div className="w-[380px] max-w-full bg-primary rounded-2xl shadow-xl p-6 font-sans text-secondary">
			<div className="bg-white rounded-2xl shadow-sm p-5">
				<h2 className="font-heading text-xl font-bold text-secondary">
					Sign Out?
				</h2>
				<p className="text-sm text-gray-500 mt-2">
					Are you sure you want to sign out?
				</p>
			</div>

			<div className="flex justify-end gap-3 mt-4">
				<button
					className="px-5 py-2 bg-white border border-gray-200 text-secondary font-semibold rounded-lg shadow-sm hover:bg-gray-50 transition"
					onClick={() => setIsModalOpen(false)}
				>
					Cancel
				</button>
				<button
					className="px-6 py-2 bg-accent text-white font-semibold rounded-lg shadow-sm hover:opacity-90 transition"
					onClick={handleLogout}
				>
					Confirm
				</button>
			</div>
		</div>
	</div>
        )}
        </div>
    );
}