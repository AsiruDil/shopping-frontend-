import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-peach border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        {/* Left: brand */}
        <div className="leading-tight">
          <span className="block font-heading font-semibold text-xs tracking-widest uppercase text-secondary">
            Aurelia Market
          </span>
          <span className="block mt-1 text-[11px] text-accent">
            Curated pieces. Beautiful living.
          </span>
        </div>

        {/* Right: links */}
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium text-accent">
          <Link to="/our-story" className="hover:opacity-70 transition-opacity">
            Our Story
          </Link>
          <Link to="/shipping-returns" className="hover:opacity-70 transition-opacity">
            Shipping &amp; Returns
          </Link>
          <a href="mailto:hello@aureliamarket.com" className="hover:opacity-70 transition-opacity">
            hello@aureliamarket.com
          </a>
        </nav>

      </div>
    </footer>
  );
}