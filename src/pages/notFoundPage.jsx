import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-24">
      <p className="font-heading font-semibold text-7xl text-accent">404</p>
      <h1 className="mt-3 font-heading font-medium text-2xl">Page not found</h1>
      <p className="mt-2 text-sm text-secondary/80">Check the address, or go back to the home page.</p>
      <Link to="/" className="mt-6 bg-accent text-white text-xs font-bold tracking-wider uppercase px-6 py-3 rounded">
        Back to home
      </Link>
    </div>
  );
}