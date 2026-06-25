import React from "react";
import Link from "next/link";
import { restaurantInfo } from "@/lib/data";

const Footer = () => {
  return (
    <footer className="bg-[#1C1917] text-white pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Logo & Tagline */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-display font-bold text-white">
                The Clay Spoon
              </span>
              <div className="w-2 h-2 rounded-full bg-primary" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {restaurantInfo.tagline}
            </p>
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} The Clay Spoon. All rights reserved.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Menu", href: "/menu" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Find Us</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <p>{restaurantInfo.address}</p>
              <p>Phone: {restaurantInfo.phone}</p>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                  Hours
                </p>
                <p>Mon–Sat: {restaurantInfo.hours.monSat}</p>
                <p>Sunday: {restaurantInfo.hours.sunday}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-xs">
            Website by{" "}
            <a
              href="https://pixorastudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Pixora Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
