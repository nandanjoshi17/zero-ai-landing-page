/**
 * FooterSection Component
 */

import { Link, LinkSolid } from "./SvgIcon";

export function FooterSection() {
  return (
    <footer className="bg-oceanic text-arctic py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-forsythia rounded-lg flex items-center justify-center p-1.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-full h-full text-oceanic">
                  <ellipse cx="12" cy="12" rx="6" ry="10" />
                </svg>
              </div>
              <span className="font-bold text-lg">Zero AI</span>
            </div>
            <p className="text-sm text-arctic/70">
              Enterprise-grade AI automation platform for the future.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
                  Compliance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-arctic/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-arctic/70">
            © 2026 Zero AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
              <Link className="w-5 h-5" />
            </a>
            <a href="#" className="text-arctic/70 hover:text-forsythia transition-colors">
              <LinkSolid className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
