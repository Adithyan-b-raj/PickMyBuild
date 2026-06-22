import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-chrome/10 px-6 py-10 md:px-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <span className="font-display text-lg tracking-widest text-offwhite uppercase">
            PickMy<span className="text-crimson">Build</span>
          </span>
          <p className="font-body text-sm text-chrome/60 mt-2">
            &copy; {new Date().getFullYear()} PickMyBuild. All rights reserved.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-3 font-display text-xs uppercase tracking-widest">
          <Link to="/privacy-policy" className="text-chrome hover:text-crimson transition-colors">Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="text-chrome hover:text-crimson transition-colors">Terms of Service</Link>
          <Link to="/refund-policy" className="text-chrome hover:text-crimson transition-colors">Refund Policy</Link>
          <Link to="/shipping-policy" className="text-chrome hover:text-crimson transition-colors">Shipping Policy</Link>
          <Link to="/contact" className="text-chrome hover:text-crimson transition-colors">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
}
