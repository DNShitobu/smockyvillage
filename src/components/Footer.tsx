"use client";

import { useState } from "react";
import { Instagram, Twitter, Youtube, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-3">
                Get Exclusive Drops
              </h3>
              <p className="text-white/60 text-lg">
                Subscribe to our newsletter and be the first to know about new
                drops, exclusive discounts, and behind-the-scenes content.
              </p>
            </div>
            <div>
              {subscribed ? (
                <div className="bg-[#75D96A] text-black px-6 py-4 rounded-xl flex items-center gap-3">
                  <span className="text-2xl">🎉</span>
                  <span className="font-semibold">
                    You&apos;re in! Check your inbox for a welcome gift.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFE100]"
                    required
                  />
                  <button
                    type="submit"
                    className="btn-primary px-8 py-4 rounded-full flex items-center gap-2"
                  >
                    Subscribe
                    <ArrowRight size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <Link href="/" className="text-3xl font-bold tracking-tight">
              MRBEAST<span className="text-[#FFE100]">.</span>
            </Link>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              The ONLY Official Merch Store for MrBeast. Quality apparel and
              accessories for the fans, by the fans.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#E74683] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00BCE7] transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-lg mb-4">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Press
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-[#FFE100] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2024 MrBeast Store. All rights reserved.
            </p>
            <p className="text-white/40 text-sm">
              This is a demo website. Not affiliated with MrBeast.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
