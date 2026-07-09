import React, { useState } from "react";
import { Mail, Send, ShieldCheck, Sparkles } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [citizenName, setCitizenName] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("submitting");
    
    // Simulate parchment royal signature wait time
    setTimeout(() => {
      // Derive a cool fantasy title/name from the email prefix
      const prefix = email.split("@")[0];
      const randomizedTitles = [
        "Shield-Bearer",
        "Vanguard Scholar",
        "Aether Initiate",
        "Iron Mason",
        "Shadow Weaver",
        "Royal Chronicler"
      ];
      const randomTitle = randomizedTitles[prefix.length % randomizedTitles.length];
      const capitalizedPrefix = prefix.charAt(0).toUpperCase() + prefix.slice(1);
      
      setCitizenName(`${capitalizedPrefix} the ${randomTitle}`);
      setStatus("success");
    }, 1500);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto rounded-xl p-1 overflow-hidden">
      {/* Animated glowing border */}
      <div className="absolute inset-0 bg-gradient-to-r from-crimson via-gold/50 to-crimson rounded-xl opacity-30 animate-pulse" />
      
      {/* Content wrapper */}
      <div className="relative bg-[#141414] rounded-xl p-6 md:p-10 border border-gold/15 shadow-2xl">
        {/* Decorative corner borders */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/40" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/40" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/40" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/40" />

        {status !== "success" ? (
          <div>
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono tracking-[0.2em] uppercase text-gold font-bold mb-3">
                <Sparkles className="w-3 h-3 text-gold" /> Imperial Decree
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-white font-bold tracking-wide mb-3">
                Become a Citizen of Rankcurse
              </h3>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Swear your loyalty to the Iron Crown. Gain entry to exclusive libraries and receive royal communications directly from the Palace.
              </p>
            </div>

            {/* Newsletter Bullet Perks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-center md:text-left">
              <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex flex-col md:flex-row items-center gap-3">
                <span className="text-lg">📜</span>
                <div>
                  <h4 className="text-xs font-semibold text-gold font-serif">Chapter Announcements</h4>
                  <p className="text-[11px] text-zinc-500">Read new chapters first</p>
                </div>
              </div>

              <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex flex-col md:flex-row items-center gap-3">
                <span className="text-lg">📖</span>
                <div>
                  <h4 className="text-xs font-semibold text-gold font-serif">Book Releases</h4>
                  <p className="text-[11px] text-zinc-500">Pre-order alerts & paperback sales</p>
                </div>
              </div>

              <div className="p-3 bg-black/40 border border-zinc-800/80 rounded flex flex-col md:flex-row items-center gap-3">
                <span className="text-lg">🗝️</span>
                <div>
                  <h4 className="text-xs font-semibold text-gold font-serif">Exclusive Content</h4>
                  <p className="text-[11px] text-zinc-500">Deep lore & character artwork</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
              <div className="relative flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    disabled={status === "submitting"}
                    className="w-full pl-10 pr-4 py-3 text-sm bg-black/70 border border-zinc-800 focus:border-gold/50 rounded focus:outline-none focus:ring-1 focus:ring-gold/30 text-[#F8F8F8] transition-all duration-200 placeholder:text-zinc-600 disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="px-6 py-3 bg-crimson hover:bg-red-800 border border-gold/30 hover:border-gold text-white font-serif font-medium text-sm tracking-widest uppercase transition-all duration-300 rounded flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-lg shadow-crimson/20"
                >
                  {status === "submitting" ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Swear Allegiance</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-[10px] text-center text-zinc-600 mt-3 font-mono">
                Your email is safely locked in the royal vault. No spam, only crown edicts.
              </p>
            </form>
          </div>
        ) : (
          /* Citizenship Success Certificate Card */
          <div className="text-center py-6 animate-fade-in">
            <div className="w-16 h-16 bg-gold/10 border border-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-gold/10">
              <ShieldCheck className="w-8 h-8 text-gold animate-bounce" />
            </div>

            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-gold font-bold">
              Royal Seal Registered
            </span>
            
            <h3 className="text-3xl font-serif text-white font-bold tracking-wide mt-2 mb-4">
              Welcome, Citizen of Rankcurse
            </h3>

            {/* Realistic Parchment Certificate Frame */}
            <div className="max-w-md mx-auto my-6 p-6 bg-[#211a12] border-2 border-double border-gold/40 rounded-lg shadow-inner relative text-amber-100 font-serif">
              {/* Corner scroll shapes */}
              <div className="absolute top-1 left-1 text-gold/30 text-xs">◆</div>
              <div className="absolute top-1 right-1 text-gold/30 text-xs">◆</div>
              <div className="absolute bottom-1 left-1 text-gold/30 text-xs">◆</div>
              <div className="absolute bottom-1 right-1 text-gold/30 text-xs">◆</div>

              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-200/60 block mb-2">
                Imperial Edict # {Math.floor(Math.random() * 9000 + 1000)}
              </span>
              <p className="text-sm italic text-amber-200/80 mb-4">
                "Let it be known across all nine realms that by royal pact and blood oath, the bearer is hereby declared a sovereign citizen of the Crimson Keep."
              </p>
              
              <div className="text-lg font-bold text-gold tracking-widest uppercase border-y border-gold/20 py-2 my-2 font-serif">
                {citizenName}
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-amber-200/50">
                <span>SEAL OF ENDAR CRIMSON</span>
                <span>YEAR OF THE THRONE: 2026</span>
              </div>
            </div>

            <p className="text-sm text-zinc-400 max-w-sm mx-auto">
              You are officially registered. The first chapter release announcement has been dispatched to <strong className="text-zinc-200">{email}</strong>.
            </p>

            <button
              onClick={() => {
                setEmail("");
                setStatus("idle");
              }}
              className="mt-6 text-xs text-gold/60 hover:text-gold border-b border-gold/20 hover:border-gold transition-all duration-200"
            >
              Register another advisor
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
