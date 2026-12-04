import { Link, NavLink, Route, Routes } from "react-router-dom";
import { FiTruck, FiRefreshCw, FiBell, FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import LoginPage from "./loginPage";

const icon = "w-[18px] h-[18px] shrink-0 text-accent";

export default function LoginRegisterPage() {

    const tabClass = ({ isActive }) =>
        `flex-1 text-center py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            isActive
                ? "bg-white text-secondary shadow-sm"
                : "text-secondary/60 hover:text-secondary"
        }`;

    return (
        <div className="w-full min-h-screen flex flex-col bg-primary">

            {/* Header */}
            <header className="bg-white border-b border-secondary/10">
                <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center">
                            <FiShoppingBag className="w-5 h-5" />
                        </span>
                        <span className="font-heading font-semibold text-xl text-secondary">Cartly</span>
                    </Link>
                    <Link to="/" className="flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                        <FiArrowLeft className="w-4 h-4" /> Back to Store
                    </Link>
                </div>
            </header>

            {/* Main */}
            <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
                <div className="w-full max-w-5xl bg-white rounded-2xl border border-secondary/10 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">

                    {/* Left side (hidden on mobile) */}
                    <div className="hidden md:flex flex-col p-10 bg-[#EFF6FF]">

                        <h2 className="mt-3 font-heading font-bold text-3xl text-secondary">
                            Shop Smarter Every Day
                        </h2>
                        <p className="mt-3 text-sm text-secondary/70 leading-relaxed font-sans">
                            Sign in or create a free Cartly account to save favorites, unlock flash deals, and check out in two clicks.
                        </p>

                        <div className="mt-6 rounded-xl overflow-hidden border border-secondary/10 bg-primary aspect-[16/9]">
                            <img
                                src="/login-banner.jpg"
                                alt="Cartly products"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <ul className="mt-6 flex flex-col gap-3.5 text-sm text-secondary/80 font-sans">
                            <li className="flex items-center gap-3">
                                <FiTruck className={icon} /> Free express delivery on orders over $35
                            </li>
                            <li className="flex items-center gap-3">
                                <FiRefreshCw className={icon} /> 30-day hassle-free returns &amp; instant refunds
                            </li>
                            <li className="flex items-center gap-3">
                                <FiBell className={icon} /> Early access to daily flash deals
                            </li>
                        </ul>
                    </div>

                    {/* Right side */}
                    <div className="flex flex-col p-5 sm:p-10">

                        {/* Tabs */}
                        <div className="flex p-1 gap-1 rounded-xl bg-primary border border-secondary/10">
                            <NavLink to="/login_register/login" className={tabClass}>Sign In</NavLink>
                            <NavLink to="/login_register/register" className={tabClass}>Create Account</NavLink>
                        </div>

                        <div className="mt-8">
                            <Routes>
                                <Route path="/login" element={<LoginPage />} />
                                <Route
                                    path="/register"
                                    element={<h1 className="font-heading font-bold text-2xl text-secondary">Register page</h1>}
                                />
                            </Routes>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-secondary/10 h-14 flex items-center justify-center px-4 text-xs text-secondary/70 text-center font-sans">
                © 2026 Cartly Shopping · Safe &amp; Secure Checkout
            </footer>
        </div>
    );
}