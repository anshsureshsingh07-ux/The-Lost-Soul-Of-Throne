import React from "react";
import { X, Crown, Landmark, Users, Scroll, Compass, Shield, Sparkles } from "lucide-react";
import { Kingdom } from "../data";

interface KingdomModalProps {
  kingdom: Kingdom;
  onClose: () => void;
}

export default function KingdomModal({ kingdom, onClose }: KingdomModalProps) {
  // Map placeholders with coordinates and specific descriptions to give it a rich worldbuilding feel.
  const mapCoordinates = {
    rankcurse: "Latitude: 42° N • Longitude: 18° E (South Central Plain)",
    drectures: "Latitude: 58° N • Longitude: 11° W (Northern Shadow Marsh)",
    broniwest: "Latitude: 31° N • Longitude: 45° E (Eastern Golden Basin)",
    ashara: "Latitude: 12° N • Longitude: 22° E (Southern Desert Dunes)",
    icestrom: "Latitude: 74° N • Longitude: 05° E (Arctic Frost Peaks)",
    flalemate: "Latitude: 25° N • Longitude: 14° W (Volcanic Ash Rim)",
    solmere: "Latitude: 33° N • Longitude: 65° W (Sapphire Blue Archipelago)",
    ironvale: "Latitude: 49° N • Longitude: 35° E (Subterranean Deep Roots)",
    uomc: "Latitude: 88° N • Longitude: Variable (Floating Sky Sector)"
  }[kingdom.id] || "Latitude: Unknown • Longitude: Secret";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl glass-card-crimson text-[#F8F8F8] border border-gold/40 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Medieval Corner Accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold/60" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold/60" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold/60" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold/60" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-gold transition-colors duration-200 border border-zinc-800 rounded bg-zinc-950/80 hover:border-gold/50"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          
          {/* Left / Top Column: Details & Stats */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-1 text-[10px] uppercase font-mono tracking-widest bg-crimson/30 border border-crimson text-red-200 rounded">
                  Faction Profile
                </span>
                <span className="text-[11px] text-gold font-mono flex items-center gap-1">
                  <Compass className="w-3 h-3" /> {mapCoordinates}
                </span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-serif text-white font-bold gold-glow tracking-wide mb-6">
                {kingdom.name}
              </h3>

              {/* Grid of Key Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3">
                  <Crown className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Ruler / Monarch</h4>
                    <p className="text-sm font-semibold text-zinc-100">{kingdom.ruler}</p>
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3">
                  <Shield className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Royal House</h4>
                    <p className="text-sm font-semibold text-zinc-100">{kingdom.house}</p>
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3 col-span-1 sm:col-span-2">
                  <Scroll className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Formal Title</h4>
                    <p className="text-sm font-semibold text-zinc-100">{kingdom.title}</p>
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3">
                  <Landmark className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Capital City</h4>
                    <p className="text-sm font-semibold text-zinc-100">{kingdom.capital}</p>
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3">
                  <Users className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Population</h4>
                    <p className="text-sm font-semibold text-zinc-100">{kingdom.population}</p>
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3 col-span-1 sm:col-span-2">
                  <Sparkles className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Known For</h4>
                    <p className="text-sm font-semibold text-gold">{kingdom.knownFor}</p>
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex items-start gap-3 col-span-1 sm:col-span-2">
                  <Scroll className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Primary Culture</h4>
                    <p className="text-sm text-zinc-200 leading-snug">{kingdom.culture}</p>
                  </div>
                </div>
              </div>

              {/* History / Description */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-serif uppercase tracking-widest text-gold mb-2 border-b border-zinc-800 pb-1 flex items-center gap-2">
                    <span>📜</span> Chronicle History
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed text-justify">
                    {kingdom.history}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-serif uppercase tracking-widest text-gold mb-2 border-b border-zinc-800 pb-1 flex items-center gap-2">
                    <span>⚔️</span> Tactical Relevance in Series
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed text-justify">
                    In the novel <em>The Lost Soul of Throne</em>, {kingdom.name} serves as a pivotal stage in the Grand Faction War. 
                    The specific geographical advantages of {kingdom.capital} allow for high-stakes political intrigue and strategic military maneuvers 
                    that heavily test the loyalty of major characters.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right / Bottom Column: Custom Fantasy Map Placeholder Graphic */}
          <div className="md:col-span-5 flex flex-col justify-between bg-black/50 border border-zinc-800 rounded-lg p-4">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-gold text-center mb-3">
                Archival Territory Map
              </h4>
              
              {/* Map Illustration Frame */}
              <div className="relative w-full aspect-square bg-[#1a1410] border border-gold/30 rounded overflow-hidden flex flex-col items-center justify-center p-4">
                {/* Vintage map background effect */}
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-cover bg-center"
                  style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=400&q=80')"
                  }}
                />
                
                {/* Stylized Compass Rose */}
                <div className="w-16 h-16 border border-gold/40 rounded-full flex items-center justify-center animate-spin-slow mb-4 relative">
                  <div className="w-1 h-12 bg-gold absolute top-2" />
                  <div className="w-12 h-1 bg-gold/50 absolute left-2" />
                  <span className="text-[8px] text-gold font-mono absolute -top-1">N</span>
                  <span className="text-[8px] text-gold font-mono absolute -bottom-1">S</span>
                </div>

                {/* Simulated topographical rings and nodes */}
                <div className="space-y-3 text-center z-10">
                  <span className="text-xs font-serif text-amber-100 uppercase tracking-widest block font-bold">
                    {kingdom.capital}
                  </span>
                  <div className="w-20 h-[1px] bg-gold/30 mx-auto" />
                  <p className="text-[11px] text-amber-200/80 italic font-mono px-4 leading-relaxed">
                    "A high-security citadel secured by colossal ancient walls and complex runic lock-gates."
                  </p>
                </div>

                {/* Territory Marker Box */}
                <div className="absolute bottom-2 right-2 bg-black/90 border border-gold/20 px-2 py-1 rounded text-[9px] font-mono text-gold">
                  Grid Ref: {kingdom.name.substring(0, 3).toUpperCase()}-940
                </div>

                {/* Subtle pulse animation for capital location */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-crimson/40 border border-crimson rounded-full animate-ping pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gold rounded-full pointer-events-none" />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800 text-center">
              <p className="text-[11px] text-zinc-500 italic">
                Official Cartography by Ansh Singh, Worldbuilder.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
