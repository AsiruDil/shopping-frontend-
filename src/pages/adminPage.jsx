import { Link, Route, Routes } from "react-router-dom";
import {
    FiGrid, FiShoppingCart, FiPackage, FiUsers, FiZap, FiStar,
    FiSearch, FiPlus, FiShoppingBag, FiExternalLink,
} from "react-icons/fi";
import AdminProductPage from "./admin/AdminProductPage";
import AdminAddProductPage from "./admin/AdminAddProductPage";
import AdminEditProductPage from "./admin/AdminEditProductPage";

export default function AdminPage() {
    return (
        <div className="w-full h-screen flex bg-primary font-sans text-secondary">

            {/* Sidebar */}
            <aside className="w-[260px] h-full bg-white border-r border-secondary/10 flex flex-col">
                <div className="h-16 px-5 flex items-center justify-between border-b border-secondary/10">
                    <Link to="/admin" className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center">
                            <FiShoppingBag className="w-5 h-5" />
                        </span>
                        <span className="font-heading font-semibold text-xl">Cartly</span>
                    </Link>
                    <span className="text-[11px] font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                        Admin
                    </span>
                </div>

                <nav className="flex-1 p-4 flex flex-col gap-1">
                    <Link to="/admin" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-secondary/70 hover:bg-accent/10 hover:text-accent"><FiGrid /> Overview</Link>
                    <Link to="/admin/products" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-secondary/70 hover:bg-accent/10 hover:text-accent"><FiPackage /> Products</Link>
                    <Link to="/admin/orders" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-secondary/70 hover:bg-accent/10 hover:text-accent"><FiShoppingCart /> Orders</Link>
                    <Link to="/admin/customers" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-secondary/70 hover:bg-accent/10 hover:text-accent"><FiUsers /> Customers</Link>
                    <Link to="/admin/flashDeals" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-secondary/70 hover:bg-accent/10 hover:text-accent"><FiZap /> Flash Deals</Link>
                    <Link to="/admin/reviews" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-secondary/70 hover:bg-accent/10 hover:text-accent"><FiStar /> Reviews</Link>
                </nav>

                <div className="p-4 border-t border-secondary/10">
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-secondary/10 bg-primary text-sm font-medium hover:bg-secondary/5"
                    >
                        <FiExternalLink /> View Storefront
                    </Link>
                </div>
            </aside>

            {/* Right side */}
            <div className="flex-1 min-w-0 h-full flex flex-col">

                {/* Header */}
                <header className="h-16 bg-white border-b border-secondary/10 px-6 flex items-center justify-between">
                    <div className="flex items-center gap-2 w-64 px-3 py-2 rounded-lg bg-primary border border-secondary/10">
                        <FiSearch className="text-secondary/50" />
                        <input
                            type="text"
                            placeholder="Search orders or SKUs..."
                            className="w-full bg-transparent outline-none text-sm"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                       

                        <div className="flex items-center gap-2.5">
                            <span className="w-9 h-9 rounded-full bg-accent/10 text-accent text-xs font-semibold flex items-center justify-center">
                                SC
                            </span>
                            <div className="leading-tight">
                                <p className="text-sm font-semibold">Sarah Chen</p>
                                <p className="text-[11px] text-secondary/60">Store Manager</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <Routes>
                        <Route path="/" element={<h1 className="font-heading font-bold text-2xl">Overview Page</h1>} />
                        <Route path="/products" element={<AdminProductPage/>} />
                        <Route path="/orders" element={<h1 className="font-heading font-bold text-2xl">Orders Page</h1>} />
                        <Route path="/customers" element={<h1 className="font-heading font-bold text-2xl">Customers Page</h1>} />
                        <Route path="/flashDeals" element={<h1 className="font-heading font-bold text-2xl">Flash Deals Page</h1>} />
                        <Route path="/reviews" element={<h1 className="font-heading font-bold text-2xl">Reviews Page</h1>} />
                        <Route path="/addProducts" element={<AdminAddProductPage/>}/>
                        <Route path="/edit-product" element={<AdminEditProductPage/>}/>
                    </Routes>
                </main>
            </div>
        </div>
    );
}