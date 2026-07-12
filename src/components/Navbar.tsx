import React, { useState, useEffect } from "react";
import { Menu, X, Crown, MessageSquare, Book, Image as ImageIcon, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // Background change on scroll
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check active section
      const sections = ["home", "about", "books", "world", "characters", "timeline", "gallery", "blog", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Books", href: "#books", id: "books" },
    { label: "World Map", href: "#world", id: "world" },
    { label: "Characters", href: "#characters", id: "characters" },
    { label: "Royal Road", href: "#books", id: "royalroad" }, // link to books/platforms
    { label: "Gallery", href: "#gallery", id: "gallery" },
    { label: "Blog", href: "#blog", id: "blog" },
    { label: "Contact", href: "#contact", id: "contact" }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? "glass-nav py-3 border-b border-gold/20 shadow-xl" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <span className="text-gold font-serif text-2xl tracking-[0.15em] font-bold uppercase group-hover:scale-105 transition-transform duration-200">A & A</span>
            <div className="h-6 w-px bg-gold/30"></div>
            <div className="flex flex-col">
              <span className="font-serif text-xs font-bold tracking-[0.2em] text-white uppercase group-hover:text-gold transition-colors duration-200">
                Ansh & Aanchal
              </span>
              <span className="text-[8px] font-mono tracking-widest text-zinc-500 uppercase">
                Official Website
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3 py-2 text-xs uppercase font-serif tracking-widest transition-all duration-300 border-b-2 hover:text-gold ${
                    isActive 
                      ? "text-gold border-gold font-bold" 
                      : "text-zinc-400 border-transparent"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:block">
            <a 
              href="#books" 
              onClick={(e) => handleNavClick(e, "#books")}
              className="px-4 py-2 bg-crimson/20 hover:bg-crimson border border-crimson hover:border-gold text-white font-serif text-[11px] font-medium tracking-widest uppercase transition-all duration-300 rounded cursor-pointer"
            >
              Imperial Library
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-zinc-400 hover:text-gold transition-colors duration-200 border border-zinc-800 rounded bg-zinc-950/50"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0d0d0d] border-b border-gold/25 shadow-2xl p-6 space-y-3 animate-fade-in">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block px-4 py-3 rounded-md text-sm font-serif uppercase tracking-widest transition-all duration-200 border-l-2 ${
                  isActive 
                    ? "bg-crimson/15 text-gold border-gold font-bold" 
                    : "text-zinc-400 border-transparent hover:bg-zinc-900/50"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-4 border-t border-zinc-800">
            <a
              href="#books"
              onClick={(e) => handleNavClick(e, "#books")}
              className="block w-full py-3 bg-crimson border border-gold/30 text-center text-white font-serif text-xs font-bold tracking-widest uppercase rounded cursor-pointer"
            >
              📖 Read The Novel
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
