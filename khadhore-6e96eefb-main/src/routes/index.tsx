import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khadhore — Handcrafted Heritage Essentials" },
      { name: "description", content: "Handcrafted bags and essentials made slowly by artisans in West Bengal and Gujarat." },
    ],
  }),
  component: Index,
});

const HERO = "/images/hero_maroon_bag.png";
const SPLIT_L = "/images/tote_edit_maroon.png";
const SPLIT_R = "/images/woven_maroon_textile.png";
const FULL2 = "/images/manifesto_maroon_lifestyle.png";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Zara-style ultra-minimal top bar */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 md:px-10 h-14">
          <nav className="flex items-center gap-6 text-[13px] tracking-wide text-foreground">
            <a href="#" className="hover:text-primary transition">WOMAN</a>
            <a href="#" className="hover:text-primary transition">MAN</a>
            <a href="#" className="hover:text-primary transition hidden sm:inline">HOME</a>
          </nav>
          <a href="#" className="font-display text-3xl md:text-4xl tracking-[0.02em] text-foreground absolute left-1/2 -translate-x-1/2 hover:text-primary transition">
            KHADHORE
          </a>
          <nav className="flex items-center gap-5 text-[13px] tracking-wide text-foreground">
            <a href="#" className="hover:text-primary transition hidden sm:inline">LOG IN</a>
            <a href="#" className="hover:text-primary transition hidden sm:inline">HELP</a>
            <a href="#" className="hover:text-primary transition">BAG (0)</a>
          </nav>
        </div>
      </header>

      <main className="pt-14">
        {/* Full-bleed hero — Zara style */}
        <section className="relative w-full h-[calc(100vh-3.5rem)]">
          <img src={HERO} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-4 px-6">
            <p className="text-[11px] tracking-[0.35em] text-white/90">NEW COLLECTION</p>
            <h1 className="font-display text-4xl md:text-6xl text-white text-center">Heritage, slowly made.</h1>
            <a href="#" className="mt-3 text-[12px] tracking-[0.3em] text-white border-b border-white/80 pb-1 hover:opacity-70 transition">
              SHOP NOW
            </a>
          </div>
        </section>

        {/* Two-up split — clean grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <a href="#" className="relative block aspect-[3/4] overflow-hidden group">
            <img src={SPLIT_L} alt="" className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.02]" />
            <div className="absolute bottom-8 left-8">
              <p className="text-[11px] tracking-[0.3em] text-white/90 mb-2">ESSENTIALS</p>
              <p className="font-display text-2xl md:text-3xl text-white">The Tote Edit</p>
            </div>
          </a>
          <a href="#" className="relative block aspect-[3/4] overflow-hidden group">
            <img src={SPLIT_R} alt="" className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.02]" />
            <div className="absolute bottom-8 left-8">
              <p className="text-[11px] tracking-[0.3em] text-white/90 mb-2">ARTISAN</p>
              <p className="font-display text-2xl md:text-3xl text-white">Hand-woven</p>
            </div>
          </a>
        </section>

        {/* Second full-bleed editorial image */}
        <section className="relative w-full h-screen">
          <img src={FULL2} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
            <p className="text-[11px] tracking-[0.35em] text-white/90 mb-3">WOMAN</p>
            <h2 className="font-display text-3xl md:text-5xl text-white mb-5">The Manifesto</h2>
            <a href="#" className="text-[12px] tracking-[0.3em] text-white border-b border-white pb-1 hover:opacity-70 transition">
              DISCOVER
            </a>
          </div>
        </section>

        {/* Footer — minimal */}
        <footer className="px-6 md:px-10 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-[12px] tracking-wide text-foreground/80 mb-12">
            <div className="space-y-3">
              <p className="font-medium text-foreground mb-3">HELP</p>
              <p>Order Tracking</p>
              <p>Shipping</p>
              <p>Returns</p>
            </div>
            <div className="space-y-3">
              <p className="font-medium text-foreground mb-3">COMPANY</p>
              <p>About Khadhore</p>
              <p>Artisans</p>
              <p>Sustainability</p>
            </div>
            <div className="space-y-3">
              <p className="font-medium text-foreground mb-3">FOLLOW US</p>
              <p>Instagram</p>
              <p>Journal</p>
            </div>
            <div className="space-y-3">
              <p className="font-medium text-foreground mb-3">NEWSLETTER</p>
              <p className="text-muted-foreground">Subscribe for new arrivals.</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex border-b border-foreground/30">
                <input type="email" placeholder="EMAIL" className="flex-1 bg-transparent py-2 outline-none text-[12px] tracking-wide placeholder:text-muted-foreground" />
                <button className="text-[12px] tracking-wide">→</button>
              </form>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-[11px] tracking-[0.2em] text-muted-foreground pt-8 border-t border-border">
            <p>© 2026 KHADHORE</p>
            <p>MADE SLOWLY, WITH INTENT</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
