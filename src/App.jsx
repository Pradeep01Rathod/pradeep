
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Menu,
  Crosshair,
  Layers3,
} from "lucide-react";
import "./App.css";

const assets = [
  { name: "EDUCATION", number: "01", x: "19%", y: "43%" },
  { name: "HEALTHCARE", number: "02", x: "72%", y: "31%" },
  { name: "WATER", number: "03", x: "82%", y: "68%" },
  { name: "ROADS", number: "04", x: "42%", y: "76%" },
];

function App() {
  return (
    <main className="website">
      <div className="side-line" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-symbol">
            <Crosshair size={25} strokeWidth={1.5} />
          </span>
          <span>GRAMMAP</span>
        </a>

        <nav className="desktop-nav">
          <a className="active" href="#home">/home</a>
          <a href="#assets">/assets</a>
          <a href="#about">/about</a>
          <a href="#contact">/contact</a>
          <a href="#explore" className="nav-cta">
            Explore Map <ArrowUpRight size={16} />
          </a>
        </nav>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={24} />
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />

        {/* Map-inspired background details */}
        <div className="map-decoration decoration-one">
          <span>12°58' N</span>
        </div>

        <div className="map-decoration decoration-two">
          <span>VILLAGE / 001</span>
        </div>

        {assets.map((asset, index) => (
          <motion.div
            className="map-marker"
            key={asset.number}
            style={{ left: asset.x, top: asset.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.2 }}
          >
            <span className="marker-dot" />
            <span className="marker-label">{asset.name}</span>
          </motion.div>
        ))}

        <div className="availability">
          <span className="availability-dot" />
          COMMUNITY INFRASTRUCTURE / DIGITIZED
        </div>

        <div className="hero-content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            DISCOVER. DOCUMENT. DEVELOP.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            VILLAGE
            <br />
            <span>ASSETS.</span>
          </motion.h1>

          <motion.div
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="subtitle-line" />
            <p>
              MAPPING COMMUNITIES · CONNECTING RESOURCES ·
              <strong> BUILDING TOMORROW</strong>
            </p>
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            A unified digital platform to discover, map and
            document essential village infrastructure.
            Bringing community assets into one connected
            geographical view.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <a href="#explore" className="primary-button">
              EXPLORE THE MAP <ArrowDown size={16} />
            </a>

            <a href="#about" className="secondary-button">
              / DISCOVER MORE <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Right-side location information */}
        <div className="location-info">
          <MapPin size={15} />
          <span>RURAL INDIA</span>
          <span className="location-divider">/</span>
          <span>GEOSPATIAL PLATFORM</span>
        </div>

        <div className="vertical-caption">
          COMMUNITY ASSET INTELLIGENCE — 2026
        </div>

        <div className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line" />
        </div>

        {/* Bottom information strip */}
        <div className="hero-bottom">
          <span>01 — A NEW PERSPECTIVE</span>
          <span>EVERY VILLAGE HAS A STORY.</span>
          <span>EST. FOR COMMUNITIES <Layers3 size={15} /></span>
        </div>
      </section>

      {/* Intro section placeholder for next phase */}
      <section className="intro-section" id="about">
        <p className="eyebrow">BEYOND THE MAP / OUR PURPOSE</p>
        <h2>
          MAKING EVERY
          <span> ASSET VISIBLE.</span>
        </h2>
        <p>
          Connecting villages with the infrastructure
          they need through accessible geospatial technology.
        </p>
      </section>

      <section className="asset-preview" id="assets">
        <p className="eyebrow">WHAT WE DOCUMENT</p>
        <h2>ONE VILLAGE. MANY POSSIBILITIES.</h2>
        <div className="asset-list">
          <span>01 / EDUCATION</span>
          <span>02 / HEALTHCARE</span>
          <span>03 / WATER RESOURCES</span>
          <span>04 / ROADS & CONNECTIVITY</span>
        </div>
      </section>

      <footer id="contact">
        <span>GRAMMAP © 2026</span>
        <span>BUILT FOR CONNECTED COMMUNITIES.</span>
      </footer>
    </main>
  );
}

export default App;
