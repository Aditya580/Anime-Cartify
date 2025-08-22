import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; // Import useCart

/* ---------- Data (unchanged) ---------- */
export const products = [
  { id: "1", title: "Dragon Ball Z", img: "https://i.pinimg.com/1200x/d1/ec/56/d1ec56eaea2b1f7fb17834880083b383.jpg", button: "Download" },
  { id: "2", title: "Dragon Ball Super", img: "https://i.pinimg.com/736x/d5/b6/c6/d5b6c6ced728b13e831d8fe7fb3f56db.jpg", button: "Download" },
  { id: "3", title: "Dragon Ball Heroes", img: "https://i.pinimg.com/736x/63/7d/e8/637de8584300ce4b7a211af56302bf1e.jpg", button: "Download" },
  { id: "4", title: "Dragon Ball GT", img: "https://i.pinimg.com/736x/e8/13/b9/e813b9b84047fa47af8d97cda0d1def2.jpg", button: "Download" },
  { id: "5", title: "Dragon Ball Z", img: "https://i.pinimg.com/1200x/d1/ec/56/d1ec56eaea2b1f7fb17834880083b383.jpg", button: "Download" },
  { id: "6", title: "Dragon Ball Super", img: "https://i.pinimg.com/736x/d5/b6/c6/d5b6c6ced728b13e831d8fe7fb3f56db.jpg", button: "Download" },
  { id: "7", title: "Dragon Ball Heroes", img: "https://i.pinimg.com/736x/63/7d/e8/637de8584300ce4b7a211af56302bf1e.jpg", button: "Download" },
  { id: "8", title: "Dragon Ball GT", img: "https://i.pinimg.com/736x/e8/13/b9/e813b9b84047fa47af8d97cda0d1def2.jpg", button: "Download" },
];

export const statues = [
  { id: "9", title: "Super Saiyan Goku Statue", img: "/st-1.jpg", button: "Buy Now", price: 1205 },
  { id: "10", title: "Ultra Instinct Goku Statue", img: "/st-2.jpg", button: "Buy Now", price: 1670 },
  { id: "11", title: "Kid Goku Statue", img: "/st-3.jpg", button: "Buy Now", price: 1276 },
  { id: "12", title: "Goku Black Statue", img: "/st-4.jpg", button: "Buy Now", price: 620 },
  { id: "13", title: "Super Saiyan Goku Statue", img: "/st-5.jpg", button: "Buy Now", price: 520 },
  { id: "14", title: "Ultra Instinct Goku Statue", img: "/st-6.jpg", button: "Buy Now", price: 920 },
  { id: "15", title: "Kid Goku Statue", img: "/st-7.jpg", button: "Buy Now", price: 668 },
  { id: "16", title: "Goku Black Statue", img: "/st-8.jpg", button: "Buy Now", price: 969 },
];

export const toys = [
  { id: "17", title: "Goku Action Toy", img: "/ty-1.jpg", button: "Buy Now" },
  { id: "18", title: "Saiyan Battle Set", img: "/ty-2.jpg", button: "Buy Now" },
  { id: "19", title: "Goku Plush Toy", img: "/ty-3.jpg", button: "Buy Now" },
  { id: "20", title: "Dragon Ball Toy Set", img: "/ty-4.jpg", button: "Buy Now" },
  { id: "21", title: "Goku Action Toy", img: "/ty-5.jpg", button: "Buy Now" },
  { id: "22", title: "Saiyan Battle Set", img: "/ty-6.jpg", button: "Buy Now" },
  { id: "23", title: "Goku Plush Toy", img: "/ty-7.jpg", button: "Buy Now" },
  { id: "24", title: "Dragon Ball Toy Set", img: "/ty-8.jpg", button: "Buy Now" },
];

export const bedsheets = [
  { id: "25", title: "Goku Bedsheet Set", img: "/by-1.jpg", button: "Buy Now" },
  { id: "26", title: "Super Saiyan Bedsheet", img: "/by-2.jpg", button: "Buy Now" },
  { id: "27", title: "Dragon Ball Z Sheet", img: "/by-3.jpg", button: "Buy Now" },
  { id: "28", title: "Goku Ultra Bedsheet", img: "/by-4.jpg", button: "Buy Now" },
  { id: "29", title: "Goku Bedsheet Set", img: "/by-5.jpg", button: "Buy Now" },
  { id: "30", title: "Super Saiyan Bedsheet", img: "/by-6.jpg", button: "Buy Now" },
  { id: "31", title: "Dragon Ball Z Sheet", img: "/by-7.jpg", button: "Buy Now" },
  { id: "32", title: "Goku Ultra Bedsheet", img: "/by-8.jpg", button: "Buy Now" },
];

export const keychains = [
  { id: "33", title: "Goku Keychain", img: "/ky-1.jpg", button: "Buy Now" },
  { id: "34", title: "Saiyan Keychain", img: "/ky-2.jpg", button: "Buy Now" },
  { id: "35", title: "Dragon Ball Keychain", img: "/ky-3.jpg", button: "Buy Now" },
  { id: "36", title: "Ultra Instinct Keychain", img: "/ky-4.jpg", button: "Buy Now" },
  { id: "37", title: "Goku Keychain", img: "/ky-5.jpg", button: "Buy Now" },
  { id: "38", title: "Saiyan Keychain", img: "/ky-6.jpg", button: "Buy Now" },
  { id: "39", title: "Dragon Ball Keychain", img: "/ky-7.jpg", button: "Buy Now" },
  { id: "40", title: "Ultra Instinct Keychain", img: "/ky-8.jpg", button: "Buy Now" },
];

export const movies = [
  { id: "41", title: "Dragon Ball Z Movie 1", img: "/m-1.jpg", button: "Watch Now" },
  { id: "42", title: "Dragon Ball Super Movie", img: "/m-2.jpg", button: "Watch Now" },
  { id: "43", title: "Goku vs Frieza Movie", img: "/m-3.jpg", button: "Watch Now" },
  { id: "44", title: "Battle of Gods Movie", img: "/m-6.jpg", button: "Watch Now" },
  { id: "45", title: "Dragon Ball Z Movie 1", img: "/m-5.jpg", button: "Watch Now" },
  { id: "46", title: "Dragon Ball Super Movie", img: "/m-6.jpg", button: "Watch Now" },
  { id: "47", title: "Goku vs Frieza Movie", img: "/m-7.jpg", button: "Watch Now" },
  { id: "48", title: "Battle of Gods Movie", img: "/m-8.jpg", button: "Watch Now" },
];

/* ---------- Small SVG Bits (unchanged) ---------- */
const StarBurst = ({ className = "" }) => (
  <svg viewBox="0 0 60 60" className={className} fill="currentColor">
    <path d="M30 0l4.2 15 12.8-9.2-7.5 14.1 15.5 1.8-15 4.5 10.9 10L35 33.2 30 48 25 33.2 8.1 36.2l11-10-15-4.5 15.5-1.8L12.9 5.8 25.8 15 30 0z"/>
  </svg>
);

const Lightning = ({ className = "" }) => (
  <svg viewBox="0 0 120 40" className={className} fill="currentColor">
    <path d="M0 25 L25 25 L35 5 L55 35 L70 10 L85 30 L100 15 L120 15 L120 40 L0 40 Z" />
  </svg>
);

/* ---------- Components ---------- */
const Spec = ({ label, value }) => (
  <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/20 shadow-lg">
    <div className="text-xs tracking-wider text-white/70">{label}</div>
    <div className="font-extrabold text-white">{value}</div>
  </div>
);

/* Make dots clickable + show selected ring */
const ColorDot = ({ className = "", onClick, selected = false, label = "color" }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`Set hero theme: ${label}`}
    className={`w-5 h-5 rounded-full border border-white/30 shadow transition 
                hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/60 
                ${className} ${selected ? "ring-2 ring-white" : ""}`}
  />
);

const ComicCard = ({ p }) => (
  <motion.div
    whileHover={{ y: -6, rotate: -1 }}
    transition={{ type: "spring", stiffness: 350, damping: 18 }}
    className="relative group bg-white rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.25)] transform-gpu"
    style={{ border: "2px solid #FFB000" }}
  >
    <div className="absolute inset-0 rounded-2xl pointer-events-none shadow-[inset_0_0_0_4px_rgba(255,176,0,0.35)]"></div>
    <img src={p.img} alt={p.title} className="w-full h-40 object-cover rounded-xl" />
    <div className="mt-3 flex items-center justify-between">
      <p className="font-black text-gray-900 tracking-tight">{p.title}</p>
      <span className="text-xs font-bold bg-yellow-300 px-2 py-1 rounded-full">NEW</span>
    </div>
    <Link to={`/product/${p.id}`} className="mt-3 w-full block">
      <button className="w-full font-extrabold tracking-wide bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl py-2 transition">
        {p.button}
      </button>
    </Link>
  </motion.div>
);

const GoodieCard = ({ p }) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.03 }}
    transition={{ type: "spring", stiffness: 350, damping: 18 }}
    className="relative group bg-white rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.25)] transform-gpu"
    style={{ border: "2px solid #FF8C00" }}
  >
    <div className="absolute inset-0 rounded-2xl pointer-events-none shadow-[inset_0_0_0_4px_rgba(255,140,0,0.35)]"></div>
    <div className="w-full aspect-[4/3] overflow-hidden">
      <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
    </div>
    <div className="p-3">
      <div className="flex items-center justify-between">
        <p className="font-black text-gray-900 tracking-tight">{p.title}</p>
        <span className="text-xs font-bold bg-orange-300 px-2 py-1 rounded-full">HOT</span>
      </div>
      <Link to={`/product/${p.id}`} className="mt-3 w-full block">
        <button className="w-full font-extrabold tracking-wide bg-orange-400 hover:bg-orange-300 text-black rounded-xl py-2 transition">
          {p.button}
        </button>
      </Link>
    </div>
  </motion.div>
);

/* ---------- THEME MAP FOR HERO ---------- */
const HERO_THEMES = {
  gold: {
    sectionBg: "linear-gradient(135deg, #1f1402 0%, #0e0f12 60%)",
    hexBg: "linear-gradient(135deg,#ffd166 0%,#ffb000 45%,#ff8c00 100%)",
  },
  orange: {
    sectionBg: "linear-gradient(135deg, #2a1000 0%, #0e0f12 60%)",
    hexBg: "linear-gradient(135deg,#ffcf7b 0%,#ff9d00 45%,#ff6a00 100%)",
  },
  blue: {
    sectionBg: "linear-gradient(135deg, #0a2240 0%, #0e0f12 60%)",
    hexBg: "linear-gradient(135deg,#93c5fd 0%,#60a5fa 45%,#3b82f6 100%)",
  },
  black: {
    sectionBg: "linear-gradient(135deg, #000000 0%, #111111 100%)",
    hexBg: "linear-gradient(135deg,#3a3a3a 0%,#1f1f1f 45%,#000000 100%)",
  },
};

/* ---------- Page ---------- */
export default function Home() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("gold"); // default hero theme
  const cursorRef = useRef(null);
  const { addToCart } = useCart(); // Use cart context

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) {
      console.log("Skipping cursor effect setup: loading is true");
      return;
    }

    const cursorContainer = cursorRef.current;
    if (!cursorContainer) {
      console.warn("Cursor container not found. Ensure the ref is attached to the DOM.");
      return;
    }

    console.log("Cursor container found, setting up mousemove listener with z-index: 50");
    const particles = [];
    const maxParticles = 20; // Limit particles for performance
    let lastMouseX = 0;
    let lastMouseY = 0;

    const handleMouseMove = (e) => {
      if (!cursorContainer) {
        console.warn("Cursor container is null during mousemove");
        return;
      }
      const { clientX, clientY } = e;
      // Relaxed throttle for more frequent particles
      const distance = Math.sqrt((clientX - lastMouseX) ** 2 + (clientY - lastMouseY) ** 2);
      if (distance < 2) return;
      lastMouseX = clientX;
      lastMouseY = clientY;

      // Create particle
      const particle = document.createElement('div');
      particle.className =
        'absolute w-4 h-4 rounded-full bg-gradient-to-r from-yellow-300 to-orange-400 opacity-90 pointer-events-none shadow-[0_0_8px_rgba(255,165,0,0.8)]';
      particle.style.left = `${clientX}px`;
      particle.style.top = `${clientY}px`;
      particle.style.transform = 'translate(-50%, -50%)';
      particle.style.zIndex = '50'; // Ensure particles are above images
      cursorContainer.appendChild(particle);
      particles.push(particle);

      console.log(`Created particle at (${clientX}, ${clientY}), total particles: ${particles.length}, z-index: 50`);

      // Animate particle
      particle.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.9 },
          { transform: `translate(-50%, -50%) scale(0.3) translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px)`, opacity: 0 },
        ],
        { duration: 600, easing: 'ease-out' }
      );

      // Remove particle
      setTimeout(() => {
        particle.remove();
        particles.splice(particles.indexOf(particle), 1);
        console.log(`Removed particle, remaining: ${particles.length}`);
      }, 600);

      // Clean up excess particles
      if (particles.length > maxParticles) {
        const oldParticle = particles.shift();
        oldParticle.remove();
        console.log("Removed excess particle");
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      console.log("Cleaning up mousemove listener and particles");
      window.removeEventListener('mousemove', handleMouseMove);
      particles.forEach((particle) => particle.remove());
      particles.length = 0;
    };
  }, [loading]); // Depend on loading state

  // Define product for hero section's Goku figure
  const heroProduct = {
    id: "hero-goku",
    title: "Goku Action Figure",
    price: 100.55,
    img: "/goku-removebg-preview.png",
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0e0f12] flex flex-col items-center justify-center z-50">
        <style>{`
          .fire-container { width: 250px; height: 250px; animation: zoomIn 1.5s infinite alternate ease-in-out; }
          .fire-image { width: 100%; height: 100%; object-fit: contain; }
          @keyframes zoomIn { 0% { transform: scale(1); } 100% { transform: scale(1.15); } }
        `}</style>
        <div className="fire-container">
          <img src="fire.gif" alt="Fire Animation" className="fire-image" />
        </div>
        <div className="mt-6 text-white font-bold text-2xl">Loading VXSTUDIO...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#0e0f12] text-white">
      {/* Cursor Particle Container */}
      <div
        ref={cursorRef}
        className="fixed inset-0 z-50 pointer-events-none"
      ></div>

      {/* NAV */}
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between relative z-10">
        <div className="font-black tracking-widest text-xl">VX<span className="text-yellow-400">STUDIO</span></div>
        <nav className="hidden md:flex gap-8 text-sm text-white/80">
          <a href="/products" className="hover:text-white">Shop</a>
          <a href="/products" className="hover:text-white">Categories</a>
          <a href="/products" className="hover:text-white">About</a>
          <a href="/products" className="hover:text-white">Contact</a>
        </nav>
      </div>

      {/* HERO (BG changes via theme) */}
      <section
        className="relative overflow-hidden transition-[background] duration-500"
        style={{ background: HERO_THEMES[theme].sectionBg }}
      >
        {/* comic stars in bg */}
        <StarBurst className="absolute top-6 left-8 w-6 text-yellow-400/70" />
        <StarBurst className="absolute bottom-10 right-16 w-8 rotate-12 text-white/20" />

        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-8 items-center px-6 py-14">
          {/* Left - copy */}
          <div className="relative z-10">
            <h1 className="font-extrabold text-4xl sm:text-5xl leading-tight">
              DRAGON BALL Z <br />
              <span className="text-yellow-300">GOKU ACTION FIGURE</span>
            </h1>

            <div className="mt-3 text-sm text-white/70">⭐ 4.8 (2,056)</div>

            <p className="mt-4 text-white/80">
              This collectible Goku figure is crafted with premium materials and heroic detail.
              Built for display, battles, and bragging rights.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 max-w-md">
              <Spec label="WEIGHT" value="0.75 KG" />
              <Spec label="MATERIAL" value="Rubber" />
              <Spec label="HEIGHT" value="25 CM" />
            </div>

            {/* Color theme dots -> change HERO BG */}
            <div className="mt-6 flex items-center gap-4">
              <div className="text-3xl font-black">$100.55</div>
              <div className="flex items-center gap-2">
                <ColorDot
                  className="bg-yellow-400"
                  label="gold"
                  selected={theme === "gold"}
                  onClick={() => setTheme("gold")}
                />
                <ColorDot
                  className="bg-orange-500"
                  label="orange"
                  selected={theme === "orange"}
                  onClick={() => setTheme("orange")}
                />
                <ColorDot
                  className="bg-blue-500"
                  label="blue"
                  selected={theme === "blue"}
                  onClick={() => setTheme("blue")}
                />
                <ColorDot
                  className="bg-black"
                  label="black"
                  selected={theme === "black"}
                  onClick={() => setTheme("black")}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button className="px-7 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold shadow-[0_12px_30px_rgba(255,193,7,0.45)]">
                BUY NOW
              </button>
              <motion.button
                onClick={() => addToCart(heroProduct)}
                className="px-7 py-3 rounded-xl border border-white/20 hover:bg-white/10 font-bold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                Add to Cart
              </motion.button>
            </div>
          </div>

          {/* Right - hex hero with theme-driven gradient */}
          <div className="relative h-[520px] lg:h-[600px] transform-gpu" style={{ perspective: "1200px" }}>
            <motion.div
              initial={{ rotateY: -15, y: 20, opacity: 0 }}
              animate={{ rotateY: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 mx-auto w-[85%] max-w-[560px] rounded-[36px] shadow-[0_40px_120px_rgba(255,165,0,0.45)]"
              style={{
                background: HERO_THEMES[theme].hexBg,
                clipPath: "polygon(20% 0%,80% 0%,100% 50%,80% 100%,20% 100%,0% 50%)",
                transition: "background 500ms ease",
              }}
            />

            {/* floating comic shards */}
            <motion.div
              className="absolute -left-6 top-16 text-yellow-300"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Lightning className="w-24" />
            </motion.div>
            <motion.div
              className="absolute -right-4 bottom-16 text-yellow-300 rotate-180"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2.2 }}
            >
              <Lightning className="w-24" />
            </motion.div>

            {/* Goku image */}
            <motion.img
              src="/goku-removebg-preview.png"
              alt="Goku Figure"
              initial={{ scale: 0.9, rotateX: 6, y: 20 }}
              animate={{ scale: 1, rotateX: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
              className="relative z-10 mx-auto mt-8 w-[360px] lg:w-[420px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
              style={{ transformStyle: "preserve-3d" }}
            />

            {/* slider dots mimic */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 space-y-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`block w-2 h-2 rounded-full ${i === 1 ? "bg-white" : "bg-white/40"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* divider: black bar with brands */}
        <div className="bg-black/80 border-y border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap items-center justify-between gap-6 text-white/60">
            <span>Netlify</span>
            <span>Black Dragon</span>
            <span>W. Foundation</span>
            <span>Oracle</span>
            <span>Ogilvy</span>
          </div>
        </div>
      </section>

      {/* Lightning divider */}
      <div className="relative">
        <Lightning className="w-full h-10 text-yellow-400/90" />
      </div>

      {/* POPULAR COMICS */}
      <section className="relative bg-gradient-to-b from-[#FFB000] to-[#FF8C00] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-black tracking-wide mb-6 flex items-center gap-3">
            <span className="text-white/90">POPULAR COMICS</span>
            <StarBurst className="w-5 text-white/80" />
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <ComicCard key={i} p={p} />
            ))}
          </div>
        </div>
        <div className="absolute -top-6 left-0 right-0 h-6 bg-white rounded-t-[24px]" />
      </section>

      {/* GOKU'S GOODIES */}
      <section className="relative bg-[#0e0f12] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-black tracking-wide mb-8 text-yellow-300 flex items-center gap-3 justify-center"
          >
            GOKU'S GOODIES
            <StarBurst className="w-6 text-yellow-400" />
          </motion.h2>
        </div>
      </section>

      {/* Statues */}
      <section className="relative bg-gradient-to-b from-[#FF8C00] to-[#FFB000] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h3 initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="text-3xl font-black tracking-wide mb-6 flex items-center gap-3">
            <span className="text-white/90">STATUES</span>
            <Lightning className="w-8 text-white/80" />
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statues.map((p, i) => (<GoodieCard key={i} p={p} />))}
          </div>
        </div>
      </section>

      {/* Toys */}
      <section className="relative bg-gradient-to-b from-[#FFB000] to-[#FF8C00] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h3 initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="text-3xl font-black tracking-wide mb-6 flex items-center gap-3">
            <span className="text-white/90">TOYS</span>
            <StarBurst className="w-5 text-white/80" />
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {toys.map((p, i) => (<GoodieCard key={i} p={p} />))}
          </div>
        </div>
      </section>

      {/* Bedsheets */}
      <section className="relative bg-gradient-to-b from-[#FF8C00] to-[#FFB000] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h3 initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="text-3xl font-black tracking-wide mb-6 flex items-center gap-3">
            <span className="text-white/90">BEDSHEETS</span>
            <Lightning className="w-8 text-white/80" />
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {bedsheets.map((p, i) => (<GoodieCard key={i} p={p} />))}
          </div>
        </div>
      </section>

      {/* Keychains */}
      <section className="relative bg-gradient-to-b from-[#FFB000] to-[#FF8C00] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h3 initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="text-3xl font-black tracking-wide mb-6 flex items-center gap-3">
            <span className="text-white/90">KEYCHAINS</span>
            <StarBurst className="w-5 text-white/80" />
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {keychains.map((p, i) => (<GoodieCard key={i} p={p} />))}
          </div>
        </div>
      </section>

      {/* Movies */}
      <section className="relative bg-gradient-to-b from-[#FF8C00] to-[#FFB000] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h3 initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="text-3xl font-black tracking-wide mb-6 flex items-center gap-3">
            <span className="text-white/90">MOVIES</span>
            <Lightning className="w-8 text-white/80" />
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {movies.map((p, i) => (<GoodieCard key={i} p={p} />))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white/70">
        <div className="mx-auto max-w-7xl px-6 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-black text-white">VXSTUDIO</div>
            <p className="mt-3 text-sm">World wide shipping • Secure payments • Collector grade packaging</p>
          </div>
          <div className="text-sm space-y-2">
            <div className="font-bold text-white">Information</div>
            <a href="/products" className="block hover:text-white">Shipping</a>
            <a href="/products" className="block hover:text-white">Returns</a>
            <a href="/products" className="block hover:text-white">Support</a>
          </div>
          <div className="text-sm space-y-2">
            <div className="font-bold text-white">Follow</div>
            <a href="/products" className="block hover:text-white">Instagram</a>
            <a href="/products" className="block hover:text-white">Twitter/X</a>
            <a href="/products" className="block hover:text-white">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}