import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const socialLinks = [
    {
      label: "Facebook",
      href: "#",
      icon: (
        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 4.56v14.91A4.54 4.54 0 0119.5 24H4.5A4.54 4.54 0 010 19.47V4.56A4.54 4.54 0 014.5 0h15A4.54 4.54 0 0124 4.56zm-7 .94h-2.5c-.55 0-.5.46-.5 1v1.5H17l-.35 2.5H14V17h-3v-7H9V7.5h2V6c0-2.2 1.3-3.5 3.5-3.5.7 0 2.5.14 2.5.14V5.5z" />
        </svg>
      ),
    },
    {
      label: "Twitter",
      href: "#",
      icon: (
        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.95 4.57a10 10 0 01-2.82.77 4.96 4.96 0 002.16-2.72c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.061a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "#",
      icon: (
        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
  ];

  const exploreLinks = [
    { label: "Home", href: "#" },
    { label: "Listed Books", href: "#" },
    { label: "Pages to Read", href: "#" },
    { label: "New Arrivals", href: "#" },
    { label: "Best Sellers", href: "#" },
  ];

  const genreLinks = [
    { label: "Fiction", href: "#" },
    { label: "Young Adult", href: "#" },
    { label: "Self-identity", href: "#" },
    { label: "Non-fiction", href: "#" },
    { label: "Self-help", href: "#" },
  ];

  return (
    <footer className="bg-[#1a1a2e] text-gray-300">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand Column */}
        <div className="md:col-span-1">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                <path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm0 2v16h12V4H6z" />
                <path d="M8 7h8v2H8V7zm0 4h5v2H8v-2z" />
              </svg>
            </div>
            <span className="text-white text-xl font-medium">Book Vibe</span>
          </div>

          {/* Tagline */}
          <p className="text-sm text-[#9a9ab0] leading-relaxed mb-6 max-w-[240px]">
            Discover your next favorite read. Curated books for every mood,
            genre, and curiosity.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-green-500/30 flex items-center justify-center text-[#9a9ab0] hover:text-green-400 transition-colors duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-green-500 mb-4">
            Explore
          </p>
          <ul className="space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-[#9a9ab0] hover:text-green-400 transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Genre Links */}
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-green-500 mb-4">
            Genres
          </p>
          <ul className="space-y-2.5">
            {genreLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-[#9a9ab0] hover:text-green-400 transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-green-500 mb-4">
            Newsletter
          </p>
          <p className="text-sm text-[#9a9ab0] leading-relaxed mb-4">
            New books every week. No spam, just good reads.
          </p>
          <div className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/5 border border-white/10 focus:border-green-500 rounded-lg px-3 py-2.5 text-sm text-gray-200 placeholder-[#6b6b80] outline-none transition-colors duration-200 w-full"
            />
            <button
              onClick={() => setEmail("")}
              className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg px-3 py-2.5 transition-colors duration-200 w-full"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#6b6b80]">
            © 2026 Book Vibe. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-[#6b6b80] hover:text-green-400 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;