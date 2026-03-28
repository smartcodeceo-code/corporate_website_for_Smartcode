import { Link } from "react-router";
import { motion } from "motion/react";
import { Code2, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between rounded-2xl bg-white/70 px-6 py-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-md border border-white/40"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-blue-900 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg group-hover:shadow-blue-500/50 transition-all">
              <Code2 size={18} />
            </div>
            <span>Smartcode<span className="text-blue-500">Tech</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={(e) => handleScroll(e, "#contact")}
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all active:scale-95"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-700 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </motion.nav>

        {/* Mobile Dropdown */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-24 left-4 right-4 bg-white/90 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-4 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors px-4 py-2 hover:bg-blue-50/50 rounded-lg"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={(e) => handleScroll(e, "#contact")}
              className="mt-2 text-center px-5 py-3 text-base font-semibold text-white bg-blue-600 rounded-xl shadow-md hover:bg-blue-700 active:scale-95"
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </div>
    </header>
  );
}
