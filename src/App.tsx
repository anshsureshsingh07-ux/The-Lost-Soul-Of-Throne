import React, { useState, useEffect } from "react";
import { 
  Crown, BookOpen, Bookmark, Star, ArrowUpRight, ChevronRight, ChevronLeft, Map, Compass, 
  Users, Scroll, Landmark, Calendar, Mail, Send, Sparkles, Trophy, 
  Instagram, BookOpen as BookIcon, Facebook, Shield, Swords, Globe2, 
  BookMarked, Clock, ChevronDown, CheckCircle, ExternalLink, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { 
  KINGDOMS, CHARACTERS, TIMELINE, STATS, GALLERY, NEWS, 
  Kingdom, Character, TimelineEvent, StatItem, GalleryItem, NewsItem 
} from "./data";

import Navbar from "./components/Navbar";
import Book3D from "./components/Book3D";
import KingdomModal from "./components/KingdomModal";
import Newsletter from "./components/Newsletter";

// Dynamic counting component for statistics
function StatCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (end === 0) return;
    
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = Math.ceil(end / steps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="text-3xl md:text-4xl font-serif font-extrabold text-gold tracking-tight gold-glow">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function App() {
  const [selectedKingdom, setSelectedKingdom] = useState<Kingdom | null>(null);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  
  // Custom contact form submission state
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Gallery Categories
  const galleryCategories = ["All", "Castle", "Ring", "Dragon", "Battlefield", "Throne", "Ships", "Maps"];

  // Filtered gallery items
  const filteredGallery = activeGalleryFilter === "All" 
    ? GALLERY 
    : GALLERY.filter(item => item.category.toLowerCase() === activeGalleryFilter.toLowerCase());

  // Auto-cycle reviews carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Handle contact form submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: "", email: "", subject: "", message: "" });
    }, 5000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#121212] text-[#F8F8F8] relative">
      
      {/* 0. Artistic Ambient Background Glow */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0 overflow-hidden" style={{ minHeight: "100%" }}>
        <div className="absolute top-[5%] left-[10%] w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] artistic-radial-glow" />
        <div className="absolute top-[35%] right-[-10%] w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] artistic-radial-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[20%] left-[-15%] w-[80vw] h-[80vw] md:w-[55vw] md:h-[55vw] artistic-radial-glow" />
        <div className="absolute bottom-[5%] right-[5%] w-[75vw] h-[75vw] md:w-[50vw] md:h-[50vw] artistic-radial-glow" />
      </div>

      {/* 1. Header & Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      >
        {/* Background Image with Cinematic Filter */}
        <div 
          className="absolute inset-0 bg-cover bg-center select-none scale-105 pointer-events-none"
          style={{
            backgroundImage: `url('/src/assets/images/hero_castle_sky_1783516446816.jpg')`,
          }}
        />

        {/* Ambient Dark-Crimson Radial Overlay to anchor the eye */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,0,0,0.2)_0%,rgba(18,18,18,0.7)_80%)]" />

        {/* Slow Moving Fog Layer (utilizes keyframe animation in index.css) */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80')] bg-repeat-x opacity-20 pointer-events-none mix-blend-color-dodge fog-layer" />

        {/* Floating Sparks / Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-red-500/40 rounded-full blur-[1px] particle"
              style={{
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 90}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${Math.random() * 6 + 4}s`
              }}
            />
          ))}
        </div>

        {/* Hero Central Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            {/* Crown Motif */}
            <div className="flex items-center justify-center gap-1.5 text-gold mb-2">
              <Crown className="w-8 h-8 filter drop-shadow-[0_0_8px_rgba(212,175,55,0.5)] animate-pulse" />
            </div>

            {/* Subheading / Volume designation */}
            <p className="text-[#D4AF37] text-sm uppercase tracking-[0.4em] font-serif font-bold">
              Volume I
            </p>

            {/* Main Title */}
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif text-white font-extrabold leading-tight tracking-wider" style={{ fontFamily: "'Cinzel', 'Georgia', serif" }}>
              THE LOST SOUL<br/>OF <span className="text-[#8B0000]">THRONE</span>
            </h1>

            {/* Author Credit */}
            <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-[0.3em] flex flex-wrap justify-center items-center gap-x-2 gap-y-1">
              <span>by</span>
              <span className="text-white font-semibold">Ansh Singh</span>
              <span className="text-zinc-500 font-normal text-xs">&amp;</span>
              <span className="text-white font-semibold">Aanchal Dakua</span>
              <span className="text-gold text-[10px] font-mono tracking-widest bg-gold/10 border border-gold/20 px-1.5 py-0.5 rounded font-bold uppercase ml-2">(Co-Author &amp; Contributor)</span>
            </p>

            {/* Genre & Age Rating Badges */}
            <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 text-[10px] font-mono tracking-wider uppercase text-zinc-500 py-1 max-w-2xl mx-auto">
              <span className="px-2 py-0.5 border border-zinc-800 rounded bg-black/30 text-gold font-bold">Age 16+</span>
              <span className="w-1 h-1 bg-[#8B0000] rounded-full" />
              <span>Epic Fantasy</span>
              <span className="w-1 h-1 bg-[#8B0000] rounded-full" />
              <span>Political Fantasy</span>
              <span className="w-1 h-1 bg-[#8B0000] rounded-full" />
              <span>Dark Fantasy</span>
              <span className="w-1 h-1 bg-[#8B0000] rounded-full" />
              <span>Kingdom Building</span>
              <span className="w-1 h-1 bg-[#8B0000] rounded-full" />
              <span>Adventure</span>
              <span className="w-1 h-1 bg-[#8B0000] rounded-full" />
              <span>Mystery</span>
            </div>

            {/* Cinematic Slogan Quotes */}
            <div className="max-w-xl mx-auto py-2">
              <p className="italic text-base md:text-lg text-zinc-300 border-l-2 border-[#8B0000] pl-4 mt-2 text-center inline-block">
                "Every throne has a price. Every kingdom hides a secret."
              </p>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a 
                href="https://www.royalroad.com" 
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-[#8B0000] hover:bg-[#a00000] text-white px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(139,0,0,0.3)] cursor-pointer"
              >
                <span>📖 Read on Royal Road</span>
              </a>
              <a 
                href="https://www.amazon.com" 
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 text-[#D4AF37] px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🛒 Buy Paperback</span>
              </a>
              <a 
                href="https://www.goodreads.com" 
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto border border-zinc-700 hover:border-gold hover:bg-zinc-800/30 text-zinc-300 hover:text-white px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>✨ Goodreads</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-70 animate-bounce">
          <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500">Explore Factions</span>
          <ChevronDown className="w-5 h-5 text-gold" />
        </div>
      </section>

      {/* 3. Real-Time Animated Statistics Counters */}
      <section className="bg-royal-black py-16 border-y border-gold/10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 text-center">
            {STATS.map((stat, idx) => (
              <div 
                key={stat.label}
                className="p-5 rounded-md bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#D4AF37]/40 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div className="mb-2">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-serif tracking-widest text-[#D4AF37] font-bold mb-1">
                    {stat.label}
                  </h4>
                  <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider leading-snug">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Section */}
      <section id="about" className="py-24 bg-[#121212] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Meet the Architects of Rankcurse
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              The Creative Sovereigns
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Author: Ansh Singh */}
            <div className="space-y-6 bg-zinc-950/40 p-6 md:p-8 rounded-lg border border-zinc-900/60 relative">
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/20" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/20" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/20" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/20" />

              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="relative group max-w-[180px] shrink-0">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-crimson to-gold rounded opacity-25 group-hover:opacity-40 transition-opacity duration-500 blur" />
                  <div className="relative p-2 bg-zinc-950 border border-gold/20 rounded shadow-xl">
                    <img 
                      src="/src/assets/images/author_ansh_portrait_1783516475067.jpg" 
                      alt="Ansh Singh - Epic Fantasy Author" 
                      className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-700 rounded-sm"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <span className="text-[10px] font-mono text-gold uppercase tracking-widest font-bold">Author & Creator</span>
                  <h3 className="text-2xl font-serif text-white font-bold tracking-wide">
                    Ansh Singh
                  </h3>
                  <p className="text-xs text-zinc-400 italic">"Fantasy is not just an escape; it is a canvas where we play out the absolute limits of human ambition, strategy, and sacrifices."</p>
                </div>
              </div>

              <div className="text-zinc-300 text-sm leading-relaxed text-justify space-y-3 pt-2">
                <p>
                  Ansh Singh is an Indian fantasy author passionate about political fantasy, strategic warfare, worldbuilding, and emotionally driven storytelling.
                </p>
                <p>
                  Creator of the epic fantasy series <strong className="text-white gold-glow font-serif font-semibold">The Lost Soul of Throne</strong>, he began writing while still in school and continues building a vast fictional universe filled with kingdoms, mysteries, and unforgettable characters.
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-zinc-900">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Sovereign Worldbuilder</span>
                <span className="font-serif italic text-gold text-sm font-bold tracking-widest">Ansh Singh</span>
              </div>
            </div>

            {/* Right Author: Aanchal Dakua */}
            <div className="space-y-6 bg-zinc-950/40 p-6 md:p-8 rounded-lg border border-zinc-900/60 relative">
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/20" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/20" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/20" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/20" />

              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="relative group max-w-[180px] shrink-0">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-crimson to-gold rounded opacity-25 group-hover:opacity-40 transition-opacity duration-500 blur" />
                  <div className="relative p-2 bg-zinc-950 border border-gold/20 rounded shadow-xl">
                    <img 
                      src="/src/assets/images/co_author_aanchal_portrait_1783855170846.jpg" 
                      alt="Aanchal Dakua - Co-Author & Contributor" 
                      className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-700 rounded-sm"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <span className="text-[10px] font-mono text-gold uppercase tracking-widest font-bold">Co-Author & Contributor</span>
                  <h3 className="text-2xl font-serif text-white font-bold tracking-wide">
                    Aanchal Dakua
                  </h3>
                  <p className="text-xs text-zinc-400 italic">"True depth is found in the intricate networks of alliances, the lore of ancient libraries, and the quiet sacrifices of those behind the throne."</p>
                </div>
              </div>

              <div className="text-zinc-300 text-sm leading-relaxed text-justify space-y-3 pt-2">
                <p>
                  Aanchal Dakua is a talented writer, co-author, and creative contributor who helps breathe life, intricate lore, and deep historical resonance into the realms.
                </p>
                <p>
                  Working side-by-side with Ansh Singh on the epic lore of <strong className="text-white gold-glow font-serif font-semibold">The Lost Soul of Throne</strong>, she oversees the deep architectural history, character complexities, and the detailed cultures of the nine kingdoms.
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-zinc-900">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Aesthetic Scholar</span>
                <span className="font-serif italic text-gold text-sm font-bold tracking-widest">Aanchal Dakua</span>
              </div>
            </div>

          </div>
          
          <div className="flex justify-center mt-12">
            <a 
              href="#contact"
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-gold/30 text-white font-serif text-xs font-medium tracking-widest uppercase transition-all duration-300 rounded flex items-center gap-2 cursor-pointer"
            >
              <span>Request Correspondence</span>
              <ChevronRight className="w-4 h-4 text-gold" />
            </a>
          </div>

        </div>
      </section>

      {/* 5. Featured Book Section */}
      <section id="books" className="py-24 bg-royal-black border-y border-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Volume I – The Rise of the Crimson Throne
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Synopsis
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Interactive 3D Novel Cover */}
            <div className="lg:col-span-5 flex justify-center">
              <Book3D coverUrl="/src/assets/images/book_cover_throne_1783516461905.jpg" />
            </div>

            {/* Right Column: Literary Specifications & Retail CTAs */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                {/* Rating Placement */}
                <div className="flex items-center gap-1.5 text-gold">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-white ml-2">4.9 / 5</span>
                  <span className="text-xs font-mono text-zinc-500">(1,200+ global ratings)</span>
                </div>

                <h3 className="text-4xl md:text-5xl font-serif text-white font-bold tracking-wide">
                  The Lost Soul of Throne
                </h3>
                <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
                  Volume I: The Rise of the Crimson Throne • Epic Fantasy
                </p>
              </div>

              {/* Description */}
              <div className="text-zinc-300 text-sm md:text-base leading-relaxed space-y-4 text-justify">
                <p>
                  The continent stands divided among powerful kingdoms, ancient alliances, and forgotten mysteries.
                </p>
                <p>
                  Young King Endar Crimson inherits the throne of Rankcurse, but ruling a kingdom is only the beginning.
                </p>
                <p>
                  When an ancient artifact known as the Crimkor Ring awakens, forgotten histories begin resurfacing, kingdoms collide, and political alliances crumble.
                </p>
                <p>
                  As the world inches closer to another great war, Endar must decide whether he will become merely another conqueror...
                </p>
                <p className="text-gold font-serif font-semibold italic">
                  ...or the ruler history has been waiting for.
                </p>
              </div>

              {/* Technical Spec sheet */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-zinc-800">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Print Length</span>
                  <span className="text-sm font-serif font-bold text-white">380+ Pages</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Word Count</span>
                  <span className="text-sm font-serif font-bold text-white">77,000+ words</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Age Rating</span>
                  <span className="text-sm font-serif font-bold text-white">16+ (Dark Theme)</span>
                </div>
              </div>

              {/* Store & Reading Platform Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="https://www.amazon.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-6 py-3 bg-gold hover:bg-yellow-500 border border-gold hover:border-yellow-300 text-black font-serif text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded flex items-center gap-2 cursor-pointer shadow-lg shadow-gold/10"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-black" />
                  <span>Buy on Amazon</span>
                </a>

                <a 
                  href="https://www.royalroad.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-gold/30 text-white font-serif text-xs font-medium tracking-widest uppercase transition-all duration-300 rounded flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Read on Royal Road</span>
                </a>

                <a 
                  href="https://www.goodreads.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-6 py-3 bg-[#1e1e1e] hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white font-serif text-xs tracking-widest uppercase transition-all duration-300 rounded flex items-center gap-2 cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5 text-orange-400" />
                  <span>Goodreads Portfolio</span>
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. World Section: Dynamic Realms of Rankcurse */}
      <section id="world" className="py-24 bg-[#121212] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Fictional Cartography & Factions
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              The Nine Kingdoms
            </h2>
            <p className="text-sm text-zinc-400 max-w-lg mx-auto mt-2">
              Explore the rich political landscape of 'The Lost Soul of Throne'. Click on any crown card to unlock historical archives, capitals, and alignment files.
            </p>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          {/* Grid of Interactive Kingdom Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {KINGDOMS.map((kingdom) => (
              <div
                key={kingdom.id}
                onClick={() => setSelectedKingdom(kingdom)}
                className="group relative rounded-lg p-6 bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#D4AF37]/40 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col justify-between aspect-video sm:aspect-auto sm:min-h-[180px] shadow-xl"
              >
                {/* Decorative gold mesh hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-crimson/5 via-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-gold/20 group-hover:bg-gold/80 transition-all duration-300" />
                
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider mb-2">
                    Kingdom ID: {kingdom.id.toUpperCase()}-09
                  </span>
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold transition-colors duration-200 uppercase tracking-wider mb-2">
                    {kingdom.name}
                  </h3>
                  <div className="space-y-1 text-xs text-zinc-400">
                    <p className="flex items-center gap-1.5">
                      <Landmark className="w-3.5 h-3.5 text-zinc-600 group-hover:text-gold/60 transition-colors" />
                      <span>Capital: <strong>{kingdom.capital}</strong></span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5 text-zinc-600 group-hover:text-gold/60 transition-colors" />
                      <span>Ruler: <strong>{kingdom.ruler}</strong></span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#D4AF37] font-mono uppercase tracking-widest">
                  <span>Open Archives</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Character Section: Appendix of Major Players */}
      <section id="characters" className="py-24 bg-royal-black border-y border-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              The Major Actors & Sovereigns
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Character Profiles
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHARACTERS.map((char) => (
              <div 
                key={char.id}
                className="rounded-lg bg-white/5 border border-white/10 backdrop-blur-md p-5 hover:border-[#D4AF37]/30 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Portrait Placeholder with customized crest background */}
                  <div className="relative w-full aspect-[4/3] rounded bg-[#1a1a1a] border border-white/10 flex items-center justify-center overflow-hidden mb-4">
                    {/* Abstract design elements to simulate medieval sigil */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_0%,transparent_70%)]" />
                    
                    {/* Display character letter */}
                    <div className="text-7xl font-serif font-black text-zinc-800/80 group-hover:text-gold/20 select-none">
                      {char.name.charAt(0)}
                    </div>
 
                    {/* Character Sigil Badge */}
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/80 border border-gold/20 rounded">
                      {char.kingdom === "Rankcurse" ? <Swords className="w-4 h-4 text-red-500" /> : <Shield className="w-4 h-4 text-amber-500" />}
                    </div>
                  </div>
 
                  {/* Character Meta */}
                  <div className="space-y-1 mb-3">
                    <span className="text-[10px] font-mono text-gold uppercase tracking-wider block">
                      {char.role}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-white tracking-wide">
                      {char.name}
                    </h3>
                    <div className="inline-flex items-center gap-1 text-[11px] text-zinc-400 font-serif">
                      <span className="w-1.5 h-1.5 bg-crimson rounded-full" />
                      <span>Kingdom: {char.kingdom}</span>
                    </div>
                  </div>
 
                  {/* Biography Paragraph */}
                  <p className="text-xs text-zinc-400 leading-relaxed text-justify">
                    {char.bio}
                  </p>
                </div>
 
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono uppercase text-zinc-500">
                  <span>Loyalty Bound</span>
                  <span className="text-[#D4AF37]">{char.kingdom.toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. Animated Progress Timeline */}
      <section id="timeline" className="py-24 bg-[#121212] relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Publication Milestones & Sagas
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Book Progress Timeline
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-32 space-y-12 pb-8">
            {TIMELINE.map((evt, idx) => (
              <div key={evt.id} className="relative pl-6 md:pl-10">
                
                {/* Timeline node icon */}
                <div className="absolute -left-3.5 top-1.5 w-6 h-6 rounded-full bg-zinc-950 border-2 border-gold flex items-center justify-center text-xs z-10 shadow-lg">
                  <span className="w-2 h-2 bg-crimson rounded-full" />
                </div>

                {/* Left Side Year Plate (Desktop only) */}
                <div className="hidden md:block absolute -left-32 top-1.5 w-24 text-right">
                  <span className="text-xs font-mono uppercase text-gold font-bold">
                    {evt.status === "Published" ? "RELEASED" : "PLANNING"}
                  </span>
                  <p className="text-[10px] text-zinc-500 mt-0.5">{evt.date}</p>
                </div>

                {/* Main Content card */}
                <div className="glass-card rounded-lg p-5 border-l-4 border-l-crimson hover:border-l-gold transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-serif font-bold text-white">
                      {evt.title}
                    </h3>
                    <span className="self-start sm:self-auto px-2 py-0.5 text-[9px] uppercase font-mono bg-zinc-900 border border-zinc-800 rounded text-zinc-300">
                      {evt.status}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {evt.description}
                  </p>

                  {/* Percentage Bar */}
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-1">
                      <span>Manuscript Progress</span>
                      <span className="text-gold font-bold">{evt.percentage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded overflow-hidden border border-zinc-800">
                      <div 
                        className="h-full bg-gradient-to-r from-crimson to-gold transition-all duration-1000" 
                        style={{ width: `${evt.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. Wallpaper & Art Gallery (with categories and fullscreen Lightbox) */}
      <section id="gallery" className="py-24 bg-royal-black border-y border-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Immersive Archival Imagery
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Fantasy Gallery
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          {/* Category Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveGalleryFilter(cat)}
                className={`px-4 py-2 text-xs font-serif uppercase tracking-widest transition-all duration-300 border rounded cursor-pointer ${
                  activeGalleryFilter === cat 
                    ? "bg-gold border-gold text-black font-bold" 
                    : "bg-transparent border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid layout of gallery files */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => {
              // Custom illustrative links using high-quality curated images
              const designUrls: Record<string, string> = {
                castle: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
                ring: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
                dragon: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80",
                battlefield: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
                throne: "https://images.unsplash.com/photo-1585007600263-71228e40c8d1?auto=format&fit=crop&w=800&q=80",
                ships: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=800&q=80",
                maps: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
              };

              const imgUrl = designUrls[item.id] || "https://picsum.photos/seed/fantasy/800/600";

              return (
                <div 
                  key={item.id}
                  onClick={() => setLightboxImage({ ...item, imageSeed: imgUrl })}
                  className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-zinc-800 hover:border-gold/40 transition-all duration-300 cursor-zoom-in bg-zinc-950"
                >
                  <img 
                    src={imgUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover vignette details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="text-[9px] font-mono text-gold uppercase tracking-widest mb-1">
                      {item.category} Category
                    </span>
                    <h4 className="text-sm font-serif font-bold text-white tracking-wide">
                      {item.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Reader Reviews Section */}
      <section className="py-24 bg-[#121212] relative border-b border-gold/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Whispers of the Realm
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Reader Reviews
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          {/* Interactive Carousel */}
          <div className="relative glass-card rounded-xl p-8 md:p-12 border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl">
            {/* Background watermarked crown emblem */}
            <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none text-white select-none">
              <Crown className="w-48 h-48" />
            </div>

            <div className="min-h-[160px] flex flex-col justify-center items-center text-center">
              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-gold text-gold filter drop-shadow-[0_0_4px_rgba(212,175,55,0.4)] animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </div>

              {/* Review Text switcher with fade transition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReviewIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <blockquote className="text-xl md:text-2xl font-serif italic text-white font-medium leading-relaxed tracking-wide px-4 md:px-8">
                    "{[
                      "An ambitious political fantasy with incredible worldbuilding.",
                      "King Endar Crimson is one of the most intelligent fantasy protagonists I've read.",
                      "A perfect blend of politics, mystery and warfare."
                    ][activeReviewIdx]}"
                  </blockquote>
                  <cite className="block text-xs font-mono text-[#D4AF37] uppercase tracking-widest font-semibold not-italic">
                    — {[
                      "Fantasy Codex Chronicles",
                      "The Medieval Review",
                      "Bestseller Bookworm Weekly"
                    ][activeReviewIdx]}
                  </cite>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Left and Right Manual Controls */}
            <button
              onClick={() => setActiveReviewIdx((prev) => (prev - 1 + 3) % 3)}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/10 hover:border-gold/50 bg-black/40 text-zinc-400 hover:text-white transition-all cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveReviewIdx((prev) => (prev + 1) % 3)}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/10 hover:border-gold/50 bg-black/40 text-zinc-400 hover:text-white transition-all cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Indicators dot bar */}
            <div className="flex justify-center items-center gap-2 mt-8">
              {[...Array(3)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReviewIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeReviewIdx === i ? "bg-[#D4AF37] w-6" : "bg-zinc-700 hover:bg-zinc-500"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Purchase Section */}
      <section id="purchase" className="py-24 bg-royal-black relative border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Secure Your Copy
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Purchase the Tome
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Large 3D book mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-crimson/20 to-gold/20 opacity-40 blur-3xl group-hover:opacity-60 transition-all duration-700" />
                <Book3D coverUrl="/src/assets/images/book_cover_throne_1783516461905.jpg" />
              </div>
            </div>

            {/* Right: Premium Purchase Buttons & Retail Info */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-crimson/15 border border-crimson/30 rounded text-[#FF4444]">
                  Now Shipping Worldwide
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-white font-semibold">
                  The Lost Soul of Throne: Volume I
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed text-justify">
                  Embark on Ansh Singh &amp; Aanchal Dakua's dark epic fantasy. Available on physical, digital, and web formats. Order the majestic paperback to adorn your bookshelf or download immediately for Kindle, Royal Road, and Goodreads.
                </p>
              </div>

              {/* Grid of four specific channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="https://www.amazon.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      <Bookmark className="w-5 h-5 fill-amber-500/10" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Format</h4>
                      <p className="text-sm font-serif font-bold text-white group-hover:text-gold transition-colors">Amazon Paperback</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://www.amazon.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded bg-gold/10 text-gold border border-gold/20">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Digital</h4>
                      <p className="text-sm font-serif font-bold text-white group-hover:text-gold transition-colors">Amazon Kindle</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://www.royalroad.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <BookIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Web Serial</h4>
                      <p className="text-sm font-serif font-bold text-white group-hover:text-gold transition-colors">Royal Road</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href="https://www.goodreads.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Community</h4>
                      <p className="text-sm font-serif font-bold text-white group-hover:text-gold transition-colors">Goodreads</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>

              <div className="p-4 rounded-lg bg-white/5 border border-white/5 flex items-center gap-3 text-xs text-zinc-400">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Standard royal delivery lines guarantee high-quality prints and matte finish for custom collector edition copies.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Latest News & Blog Section */}
      <section id="blog" className="py-24 bg-[#121212] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Dispatch From the Obsidian Keep
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Latest News & Devlogs
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {NEWS.map((news) => (
              <div 
                key={news.id}
                onClick={() => setSelectedNews(news)}
                className="group p-5 bg-white/5 border border-white/10 backdrop-blur-md rounded-lg hover:border-[#8B0000]/60 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-3">
                    <span className="text-[#D4AF37] font-semibold uppercase">{news.category}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{news.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-serif font-bold text-white group-hover:text-gold transition-colors duration-200 tracking-wide line-clamp-2 mb-3">
                    {news.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed text-justify line-clamp-3">
                    {news.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-500 group-hover:text-gold transition-colors duration-200">
                  <span>{news.date}</span>
                  <div className="flex items-center gap-1 font-mono uppercase tracking-widest text-[10px]">
                    <span>Read Scroll</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. Newsletter Block */}
      <section className="py-20 bg-royal-black border-t border-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>

      {/* 12. Contact Form & Correspondence Section */}
      <section id="contact" className="py-24 bg-[#121212] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-gold uppercase tracking-[0.2em] font-bold">
              Dispatch scrolls to the Citadel
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold tracking-wide mt-2">
              Send Correspondence
            </h2>
            <div className="w-16 h-1 bg-crimson mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left side: Information channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-white tracking-wide uppercase">
                  Royal Channels
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  For inquiries regarding publishing rights, paperback distributions, interviews, or fan letters, use the encrypted scroll lines below.
                </p>
              </div>

              {/* Direct Mail channel */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded flex items-center gap-4">
                <div className="p-3 bg-crimson/15 border border-crimson/30 rounded text-crimson">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Inscribe Direct</span>
                  <a href="mailto:anshsureshsingh07@gmail.com" className="text-sm font-serif font-bold text-gold hover:underline">
                    anshsureshsingh07@gmail.com
                  </a>
                </div>
              </div>

              {/* Social Channels List */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  Global Social Networks
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <a 
                    href="https://www.royalroad.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-zinc-950 border border-zinc-900 rounded hover:border-gold/30 transition-colors flex items-center gap-2.5"
                  >
                    <BookIcon className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-serif text-zinc-300">Royal Road</span>
                  </a>

                  <a 
                    href="https://www.goodreads.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-zinc-950 border border-zinc-900 rounded hover:border-gold/30 transition-colors flex items-center gap-2.5"
                  >
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-xs font-serif text-zinc-300">Goodreads</span>
                  </a>

                  <a 
                    href="https://www.amazon.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-zinc-950 border border-zinc-900 rounded hover:border-gold/30 transition-colors flex items-center gap-2.5"
                  >
                    <Bookmark className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-serif text-zinc-300">Amazon</span>
                  </a>

                  <a 
                    href="https://www.instagram.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-zinc-950 border border-zinc-900 rounded hover:border-gold/30 transition-colors flex items-center gap-2.5"
                  >
                    <Instagram className="w-4 h-4 text-pink-500" />
                    <span className="text-xs font-serif text-zinc-300">Instagram</span>
                  </a>

                  <a 
                    href="https://www.facebook.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-zinc-950 border border-zinc-900 rounded hover:border-gold/30 transition-colors flex items-center gap-2.5"
                  >
                    <Facebook className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-serif text-zinc-300">Facebook</span>
                  </a>

                  <a 
                    href="https://x.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-zinc-950 border border-zinc-900 rounded hover:border-gold/30 transition-colors flex items-center gap-2.5"
                  >
                    <Globe2 className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-serif text-zinc-300">X (Twitter)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right side: Interactive Form with medieval layout */}
            <div className="lg:col-span-7">
              <div className="p-6 md:p-8 bg-zinc-950 rounded-lg border border-zinc-900 relative">
                
                {/* Decorative border ornaments */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/30" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/30" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/30" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/30" />

                <h3 className="text-lg font-serif font-bold text-white uppercase tracking-wider mb-6">
                  Inscribe Your Message
                </h3>

                {contactSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-12 h-12 bg-gold/10 border border-gold rounded-full flex items-center justify-center mx-auto text-gold">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-serif font-bold text-white">Scroll Dispatched</h4>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                      Your letter is securely sealed with obsidian wax and routed via courier hawk to Ansh Singh. Expected response time: 2 days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Your Name..." 
                          className="w-full px-4 py-3 text-xs bg-black/50 border border-zinc-800 focus:border-gold/50 rounded focus:outline-none focus:ring-1 focus:ring-gold/20 text-white placeholder:text-zinc-600 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                          Email Address
                        </label>
                        <input 
                          type="email" 
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="Your Email..." 
                          className="w-full px-4 py-3 text-xs bg-black/50 border border-zinc-800 focus:border-gold/50 rounded focus:outline-none focus:ring-1 focus:ring-gold/20 text-white placeholder:text-zinc-600 transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                        Subject Line
                      </label>
                      <input 
                        type="text" 
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        placeholder="Subject of Inscription..." 
                        className="w-full px-4 py-3 text-xs bg-black/50 border border-zinc-800 focus:border-gold/50 rounded focus:outline-none focus:ring-1 focus:ring-gold/20 text-white placeholder:text-zinc-600 transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                        Inscribed Scroll Message
                      </label>
                      <textarea 
                        rows={5}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Write your letter to Ansh Singh..." 
                        className="w-full px-4 py-3 text-xs bg-black/50 border border-zinc-800 focus:border-gold/50 rounded focus:outline-none focus:ring-1 focus:ring-gold/20 text-white placeholder:text-zinc-600 transition-all duration-200 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-crimson hover:bg-red-800 border border-gold/30 hover:border-gold text-white font-serif font-bold text-xs tracking-widest uppercase rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-crimson/10"
                    >
                      <span>Dispatch Wax-Sealed Scroll</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-royal-black border-t border-gold/15 py-12 relative text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="flex items-center justify-center gap-2 text-gold">
            <Crown className="w-6 h-6 filter drop-shadow-[0_0_4px_rgba(212,175,55,0.4)]" />
            <span className="font-serif text-lg font-bold tracking-[0.2em] uppercase text-white">Ansh &amp; Aanchal</span>
          </div>

          <div className="text-xs text-zinc-400 space-y-1 font-serif">
            <p className="tracking-wide">
              Official Website of <strong>The Lost Soul of Throne</strong> series.
            </p>
            <p className="text-zinc-500 text-[11px] font-mono">
              Copyright © 2026 Ansh Singh &amp; Aanchal Dakua. All Rights Reserved.
            </p>
          </div>

          {/* Credits */}
          <div className="text-[10px] font-mono text-zinc-600">
            Design crafted under royal patent • Built for performance & responsive realms
          </div>

        </div>
      </footer>

      {/* A. Dynamic Interactive Kingdom Details Modal */}
      <AnimatePresence>
        {selectedKingdom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <KingdomModal 
              kingdom={selectedKingdom} 
              onClose={() => setSelectedKingdom(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* B. Fullscreen Wallpaper Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            onClick={() => setLightboxImage(null)}
          >
            <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col justify-center items-center">
              <img 
                src={lightboxImage.imageSeed} 
                alt={lightboxImage.title} 
                className="max-h-[70vh] object-contain rounded border border-gold/20"
                referrerPolicy="no-referrer"
              />
              <div className="text-center mt-4 space-y-1">
                <span className="text-[10px] font-mono uppercase text-gold tracking-widest">{lightboxImage.category} Category</span>
                <h3 className="text-lg font-serif font-bold text-white">{lightboxImage.title}</h3>
                <p className="text-xs text-zinc-500 italic max-w-md mx-auto">Click anywhere to return to the archives.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* C. News Blog Reader Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedNews(null)}
          >
            <div 
              className="relative max-w-2xl w-full bg-[#161616] border border-gold/20 rounded-lg p-6 md:p-8 overflow-y-auto max-h-[85vh] text-[#F8F8F8]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Corner accents */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/30" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/30" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/30" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/30" />

              <div className="flex items-center gap-2 text-[10px] font-mono text-gold uppercase mb-3">
                <span>{selectedNews.category}</span>
                <span>•</span>
                <span>{selectedNews.readTime}</span>
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-2 leading-tight">
                {selectedNews.title}
              </h3>
              <span className="text-xs text-zinc-500 font-mono block mb-6">{selectedNews.date}</span>

              {/* Elaborated custom mock text for premium reading experience */}
              <div className="text-zinc-300 text-sm leading-relaxed space-y-4 text-justify">
                <p>
                  Greetings, citizens and loyal subjects. In this special chronicle, we dive deeper into the strategic writing process behind <em>The Lost Soul of Throne</em>.
                </p>
                <p>
                  {selectedNews.summary}
                </p>
                <p>
                  As the War of Nine Banners approaches its devastating climax in Volume 3, every tactical decision made by our characters is designed with realistic administrative and historical depth. The void-iron weaponry, alchemical siege engines, and deep-core excavations in Ironvale are heavily inspired by classical military treatises.
                </p>
                <p>
                  "We wanted the political stakes to feel genuinely intense," write Ansh Singh &amp; Aanchal Dakua in their author logs. "It's not just about flashy spellcasting; it is about supplies, geography, morale, and the heavy moral price of command."
                </p>
                <p className="italic text-zinc-400 border-l-2 border-crimson pl-3 text-xs">
                  Read more details on Royal Road or buy the paperback prints today to get access to additional map layouts and detailed world glossaries!
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <a 
                  href="https://www.royalroad.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 bg-crimson hover:bg-red-800 border border-gold/30 hover:border-gold rounded text-xs text-white uppercase tracking-widest font-serif transition-colors cursor-pointer"
                >
                  Visit Publication Portal
                </a>
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="px-4 py-2 bg-transparent border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded text-xs uppercase tracking-widest font-serif transition-colors"
                >
                  Close Scroll
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
