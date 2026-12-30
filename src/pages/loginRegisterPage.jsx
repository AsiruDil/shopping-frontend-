import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { FiArrowLeft, FiShield, FiTruck, FiRefreshCw, FiBell } from "react-icons/fi";
import LoginPage from "./loginPage";
import RegisterPage from "./registerPage";
import FogetPasswordPage from "./FogetPasswordPgae";

export default function LoginRegisterPage() {
  const location = useLocation();
  const isRegister = location.pathname.toLowerCase().includes("/register");
  const isForgot = location.pathname.toLowerCase().includes("/foget-password");

  const tabClass = (active) =>
    `flex-1 text-center py-2.5 rounded text-[11px] font-semibold tracking-widest uppercase transition-colors ${
      active ? "bg-white text-secondary shadow-sm" : "text-secondary/60 hover:text-accent"
    }`;

  return (
    <div className="w-full min-h-screen flex flex-col bg-primary font-sans text-secondary">

      {/* Top bar */}
      <header className="w-full bg-white border-b border-gray-200">
        <div className="mx-auto px-4 md:px-10 h-[60px] flex items-center justify-between">
          <Link to="/" className="leading-none">
            <span className="block font-heading font-semibold text-lg tracking-widest">AURELIA</span>
            <span className="block text-[9px] tracking-[0.3em] text-accent mt-0.5">MARKET</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-accent hover:opacity-80"
          >
            <FiArrowLeft size={14} /> Back to Store
          </Link>
        </div>
      </header>

      {/* Main card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-xl overflow-hidden border border-black/5 shadow-sm">

          {/* Left promo panel */}
          <div className="hidden md:flex flex-col bg-peach px-8 py-8">
            <span className="w-fit flex items-center gap-1.5 bg-white rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider text-accent">
              <FiShield size={12} /> Trusted by 120,000+ Shoppers
            </span>

            <h2 className="mt-4 font-heading font-medium text-3xl leading-tight text-secondary">
              Shop Smarter <br /> Every Day
            </h2>
            <p className="mt-2 text-sm text-secondary/80 max-w-xs">
              Sign in or create a free Aurelia account to save favorites, unlock flash deals, and check out in two clicks.
            </p>

            <img
              src="/images/banner.jpeg"
              alt="Curated finds"
              className="mt-5 w-full h-44 object-cover rounded-lg"
            />

            <ul className="mt-5 flex flex-col gap-2.5 text-xs text-secondary/80">
              <li className="flex items-center gap-2.5"><FiTruck className="text-accent" size={15} /> Free express delivery on orders over Rs.5000</li>
              <li className="flex items-center gap-2.5"><FiRefreshCw className="text-accent" size={15} /> 30-day hassle-free returns</li>
              <li className="flex items-center gap-2.5"><FiBell className="text-accent" size={15} /> Early access to daily flash deals</li>
            </ul>
          </div>

          {/* Right form panel */}
          <div className={`px-6 md:px-8 py-8 ${isForgot ? "flex flex-col justify-center" : ""}`}>

            {/* Tabs - hidden on the forgot password page */}
            {!isForgot && (
              <div className="flex gap-1 p-1 bg-primary rounded-lg border border-black/5 mb-6">
                <Link to="/login_register/login" className={tabClass(!isRegister)}>Sign In</Link>
                <Link to="/login_register/register" className={tabClass(isRegister)}>Create Account</Link>
              </div>
            )}

            <Routes>
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="foget-password" element={<FogetPasswordPage/>}/>
              <Route path="*" element={<Navigate to="login" replace />} />
            </Routes>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-gray-200 py-4 text-center text-[11px] text-secondary/70">
        © 2026 Aurelia Market · Safe &amp; Secure Checkout
      </footer>
    </div>
  );
}