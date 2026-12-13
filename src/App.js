import { useState, useRef, useEffect } from "react";
import { buildQuote, quoteLinks } from "./quote";
import "./home.css";
import { BuyerFAQ, MobileContactBar, ServiceFinder, recordContactIntent } from "./BuyerTools";

var PHONE = "918904608193";
function WA(msg) { return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg); }
var TEL = "tel:+918904608193";

var RED = "#D42B2B";
var REDLIGHT = "#E8433A";
var DARK = "#0f1117";
var DARKER = "#0a0b0f";
var CARD = "rgba(255,255,255,0.04)";
var BORDER = "rgba(255,255,255,0.08)";
var GLASS = "rgba(255,255,255,0.06)";

function useInView(ref) {
  var state = useState(false);
  var isVisible = state[0];
  var setIsVisible = state[1];
  useEffect(function() {
    var node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined" || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) { setIsVisible(true); return; }
    var observer = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) { setIsVisible(true); }
    }, { threshold: 0.1 });
    observer.observe(node);
    return function() { observer.disconnect(); };
  });
  return isVisible;
}

function AnimatedSection(props) {
  var ref = useRef(null);
  var isVisible = useInView(ref);
  var delay = props.delay || 0;
  return (
    <div ref={ref} style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(40px)",
      transition: "opacity 0.8s ease " + delay + "s, transform 0.8s ease " + delay + "s",
    }}>
      {props.children}
    </div>
  );
}

function NISLogo(props) {
  var size = props.size || 48;
  var h = size * 1.4;
  return <img src="/logo.png" alt="NIS Logo" width={size} height={h} style={{ objectFit: "contain", display: "block" }} />;
}

function Icon(props) {
  var t = props.type;
  var c = props.color || RED;
  var s = props.size || 20;
  if (t === "menu") return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
  if (t === "close") return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
  if (t === "phone") return <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
  if (t === "whatsapp") return <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>;
  if (t === "mappin") return <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
  if (t === "star") return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill={c} stroke={c} strokeWidth="1" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
  if (t === "shield") return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke={c} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
  if (t === "zap") return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke={c} strokeWidth="1.5" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
  if (t === "truck") return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke={c} strokeWidth="1.5" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>;
  if (t === "clock") return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke={c} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
  if (t === "arrow") return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
  return null;
}

var products = [
  { name: "MS Plates", desc: "Mild Steel plates in various thicknesses (5mm to 100mm). IS 2062 Grade.", sizes: "1250x2500mm, 1500x3000mm, custom", img: "/ms-plates.jpg" },
  { name: "MS Rounds", desc: "Round bars for construction, fabrication and machining. All standard diameters.", sizes: "10mm to 300mm dia", img: "/round-discs.jpg" },
  { name: "Structural Steel", desc: "I-Beams, H-Beams, Channels, Angles and Joists for construction.", sizes: "ISMB, ISMC, ISA - all standard", img: "/precision-cutting.jpg" },
  { name: "Structural Plates", desc: "Heavy-duty plates for structural applications. High tensile and boiler quality.", sizes: "6mm to 120mm, custom cut", img: "/ms-rounds.jpg" },
];

var services = [
  { name: "Industrial Fabrication", desc: "Custom steel fabrication for industrial structures, frames, platforms, and heavy equipment components. End-to-end project execution.", img: "/precision-cutting.jpg" },
  { name: "Oxyfuel Cutting", desc: "Precision oxy-acetylene cutting for thick MS plates and structural steel. Share the grade, thickness and cut profile so the shop can confirm capacity.", img: "/oxyfuel-cutting.jpg" },
  { name: "Plasma Cutting", desc: "High-precision CNC and manual plasma cutting for intricate profiles, cleaner edges, and faster turnaround.", img: "/plasma-cutting.jpg" },
  { name: "Sheet Steel Fabrication", desc: "Bending, rolling, welding, and finishing of sheet steel for enclosures, ducts, hoppers, and custom assemblies.", img: "/ms-rounds.jpg" },
];

var navLinks = ["Home", "Products", "Services", "About", "Contact"];

function Header(props) {
  var scrollState = useState(false);
  var scrolled = scrollState[0];
  var setScrolled = scrollState[1];
  useEffect(function() {
    var h = function() { setScrolled(window.scrollY > 20); };
    window.addEventListener("scroll", h);
    return function() { window.removeEventListener("scroll", h); };
  }, []);

  return (
    <header style={{ background: scrolled ? "rgba(10,11,15,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent", position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, transition: "all 0.3s ease" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: scrolled ? "8px 20px" : "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "padding 0.3s ease" }}>
        <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }} onClick={function() { props.navigate("Home"); }}>
          <NISLogo size={36} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: 2, lineHeight: 1.1 }}>NATIONAL</div>
            <div style={{ fontSize: 8, color: "rgba(255,255,255,0.5)", letterSpacing: 4, fontWeight: 600 }}>INDUSTRIAL SERVICES</div>
          </div>
        </div>
        <nav className="desktop-nav">
          {navLinks.map(function(l) {
            return <button key={l} onClick={function() { props.navigate(l); }} className="nav-btn" style={{ background: props.page === l ? RED : "transparent", color: props.page === l ? "#fff" : "rgba(255,255,255,0.7)", border: "none", padding: "8px 16px", borderRadius: 8, fontWeight: 500, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}>{l}</button>;
          })}
          <a href={TEL} style={{ background: "linear-gradient(135deg, " + RED + ", " + REDLIGHT + ")", color: "#fff", padding: "8px 18px", borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}><Icon type="phone" size={16} /> Call Now</a>
        </nav>
        <button onClick={function() { props.setMenuOpen(!props.menuOpen); }} className="mobile-menu-btn" aria-label={props.menuOpen ? "Close menu" : "Open menu"} aria-expanded={props.menuOpen} aria-controls="mobile-site-menu" style={{ background: "none", border: "none", color: RED, cursor: "pointer" }}>
          {props.menuOpen ? <Icon type="close" /> : <Icon type="menu" />}
        </button>
      </div>
      {props.menuOpen && (
        <div id="mobile-site-menu" style={{ background: "rgba(10,11,15,0.98)", backdropFilter: "blur(20px)", padding: "10px 20px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
          {navLinks.map(function(l) {
            return <button key={l} onClick={function() { props.navigate(l); }} style={{ background: props.page === l ? RED : "transparent", color: props.page === l ? "#fff" : "rgba(255,255,255,0.7)", border: "none", padding: "14px 16px", borderRadius: 8, fontWeight: 600, fontSize: 16, cursor: "pointer", textAlign: "left" }}>{l}</button>;
          })}
          <a href={TEL} style={{ background: "linear-gradient(135deg, " + RED + ", " + REDLIGHT + ")", color: "#fff", padding: "14px 16px", borderRadius: 8, fontWeight: 700, fontSize: 15, textDecoration: "none", textAlign: "center", marginTop: 8 }}>Call Now</a>
        </div>
      )}
    </header>
  );
}

function FooterSection(props) {
  return (
    <footer style={{ background: DARKER, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "60px 20px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 40 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <NISLogo size={32} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: 2 }}>NATIONAL</div>
              <div style={{ fontSize: 8, color: "rgba(255,255,255,0.4)", letterSpacing: 4 }}>INDUSTRIAL SERVICES</div>
            </div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.5)" }}>Your trusted partner for quality steel supply and industrial fabrication in Belagavi, Karnataka.</p>
        </div>
        <div>
          <h4 style={{ color: "#fff", marginBottom: 16, fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>QUICK LINKS</h4>
          {navLinks.map(function(l) {
            return <div key={l} style={{ marginBottom: 4 }}><button onClick={function() { props.navigate(l); }} className="footer-link" style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", padding: "6px 0", fontSize: 14, transition: "color 0.2s" }}>{l}</button></div>;
          })}
        </div>
        <div>
          <h4 style={{ color: "#fff", marginBottom: 16, fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>CONTACT</h4>
          <div style={{ fontSize: 14, lineHeight: 2, color: "rgba(255,255,255,0.5)" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}><span style={{ marginTop: 4, color: RED }}><Icon type="mappin" size={16} /></span> 350-3D, Near Khadarwadi Cross, Khanapur Road, Udyambag, Belagavi 590008</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8 }}><span style={{ color: RED }}><Icon type="phone" size={16} /></span> +91 89046 08193</div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 40, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
        {"© 2026 National Industrial Services. All rights reserved."}
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a href={WA("Hi, I would like to enquire about your products and services.")} target="_blank" rel="noopener noreferrer" className="wa-fab" onClick={() => recordContactIntent("whatsapp_click", "floating_button")} aria-label="Open WhatsApp chat with NIS" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 99, background: "#25D366", width: 60, height: 60, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 24px rgba(37,211,102,0.4)", cursor: "pointer", transition: "transform 0.3s, box-shadow 0.3s" }}>
      <Icon type="whatsapp" />
    </a>
  );
}

function HomePage({ navigate, startQuote }) {
  return (
    <div className="nis-home">
      <section className="nis-wrap nis-hero">
        <div>
          <p className="nis-kicker">National Industrial Services · Belagavi</p>
          <h1>Steel supply and profile cutting.</h1>
          <p className="nis-lead">Mild steel plates, rounds and structural sections. CNC and manual plasma cutting, oxyfuel cutting and fabrication for industrial jobs in Belagavi.</p>
          <div className="nis-actionbar">
            <button className="nis-action primary" onClick={() => navigate("Services")}>Explore cutting services</button>
            <button className="nis-action" onClick={() => navigate("Products")}>Browse steel products</button>
          </div>
        </div>
        <figure className="nis-hero-art">
          <img src="/plasma-cutting.jpg" alt="Plasma cutting steel" fetchPriority="high" />
          <figcaption>CNC and manual plasma cutting · Oxyfuel cutting</figcaption>
        </figure>
      </section>
      <div className="nis-band"><div className="nis-wrap">
        <span><b>Visit us</b> · Udyambag, Belagavi</span>
        <span><b>Buying steel?</b> Share grade, size and quantity</span>
        <span><b>Getting a part cut?</b> Start with the drawing</span>
      </div></div>
      <ServiceFinder startQuote={startQuote} />
      <section className="nis-wrap nis-section">
        <p className="nis-kicker">Products and services</p>
        <h2>What do you need for your job?</h2>
        <div className="nis-grid">
          <article className="nis-card">
            <img src="/ms-plates.jpg" alt="Mild steel plates" loading="lazy" />
            <div className="nis-card-content"><h3>Steel stock</h3><p className="nis-copy">Find MS plates, round bars, beams, channels and angles. Ask us to confirm the grade, dimensions and current availability.</p><button className="nis-action" onClick={() => navigate("Products")}>View steel products</button></div>
          </article>
          <article className="nis-card">
            <img src="/precision-cutting.jpg" alt="Steel cutting and fabrication" loading="lazy" />
            <div className="nis-card-content"><h3>Cutting and fabrication</h3><p className="nis-copy">Send us a drawing or sketch. We’ll review the material, thickness and required tolerances before confirming process and feasibility.</p><button className="nis-action" onClick={() => navigate("Services")}>Compare services</button></div>
          </article>
        </div>
      </section>
      <BuyerFAQ />
      <section className="nis-wrap nis-workflow">
        <p className="nis-kicker">From drawing to enquiry</p>
        <h2>Three things to tell us up front</h2>
        <ol>
          <li><strong>What you need</strong>Share a drawing revision, part reference or steel stock size.</li>
          <li><strong>Material and quantity</strong>Include grade, thickness, quantities and any critical tolerances.</li>
          <li><strong>Timing</strong>Tell us your need-by date so the shop can confirm the next step.</li>
        </ol>
        <div className="nis-actionbar">
          <button className="nis-action primary" onClick={() => navigate("Contact")}>Build a Quote Request</button>
          <a className="nis-action" href={TEL}>Call the shop</a>
        </div>
      </section>
    </div>
  );
}

function ProductsPage({ startQuote }) {
  return (
    <div style={{ background: DARKER, padding: "100px 20px 60px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ color: RED, fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>OUR PRODUCTS</div>
          <h1 style={{ color: "#fff", fontSize: 38, fontWeight: 900, marginBottom: 12, letterSpacing: -0.5 }}>Premium Steel Products</h1>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: 50, fontSize: 16 }}>Quality steel for industrial and construction applications</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {products.map(function(p, i) {
            return (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="product-card" style={{ background: GLASS, border: "1px solid " + BORDER, borderRadius: 16, overflow: "hidden", backdropFilter: "blur(10px)" }}>
                  <div className="img-container" style={{ width: "100%", height: 220, overflow: "hidden" }}>
                    <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }} />
                  </div>
                  <div style={{ padding: "24px" }}>
                    <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 10 }}>{p.name}</h2>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>{p.desc}</p>
                    <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "10px 14px", marginBottom: 20, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                      <strong style={{ color: RED }}>Sizes: </strong>{p.sizes}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={function() { startQuote(p.name); }} style={{ flex: 1, background: "#25D366", color: "#fff", border: "none", padding: "12px", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Request pricing</button>
                      <a href={TEL} style={{ flex: 1, background: "linear-gradient(135deg, " + RED + ", " + REDLIGHT + ")", color: "#fff", padding: "12px", borderRadius: 10, fontWeight: 600, fontSize: 14, textDecoration: "none", textAlign: "center" }}>Call</a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ServicesPage({ startQuote }) {
  return (
    <div style={{ background: DARKER, padding: "100px 20px 60px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ color: RED, fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>OUR SERVICES</div>
          <h1 style={{ color: "#fff", fontSize: 38, fontWeight: 900, marginBottom: 12, letterSpacing: -0.5 }}>Fabrication & Cutting Solutions</h1>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: 50, fontSize: 16 }}>End-to-end industrial fabrication and cutting solutions</p>
        </AnimatedSection>
        {services.map(function(s, i) {
          var isReversed = i % 2 === 1;
          return (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="service-card" style={{ background: GLASS, border: "1px solid " + BORDER, borderRadius: 20, overflow: "hidden", marginBottom: 24, display: "flex", flexDirection: isReversed ? "row-reverse" : "row", flexWrap: "wrap", backdropFilter: "blur(10px)" }}>
                <div className="img-container" style={{ width: 360, minHeight: 240, flexShrink: 0, overflow: "hidden" }}>
                  <img src={s.img} alt={s.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease", display: "block" }} />
                </div>
                <div style={{ flex: 1, padding: "36px 32px", minWidth: 280, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <h2 style={{ color: "#fff", fontSize: 24, fontWeight: 800, marginBottom: 14 }}>{s.name}</h2>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>{s.desc}</p>
                  <div>
                    <button onClick={function() { startQuote(s.name); }} style={{ background: "#25D366", color: "#fff", border: "none", padding: "13px 28px", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Discuss this service</button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div style={{ background: DARKER, padding: "100px 20px 60px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ color: RED, fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>ABOUT US</div>
          <h1 style={{ color: "#fff", fontSize: 38, fontWeight: 900, marginBottom: 12, letterSpacing: -0.5 }}>A steel and cutting shop in Udyambag</h1>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: 40, fontSize: 16 }}>Steel supply and industrial fabrication in Belagavi, Karnataka</p>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div style={{ background: GLASS, border: "1px solid " + BORDER, borderRadius: 20, overflow: "hidden", backdropFilter: "blur(10px)" }}>
            <div style={{ width: "100%", height: 300, overflow: "hidden", position: "relative" }}>
              <img src="/plasma-cutting.jpg" alt="Our Workshop" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(transparent, rgba(10,11,15,0.9))" }} />
            </div>
            <div style={{ padding: "36px 36px 40px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                <NISLogo size={48} />
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", letterSpacing: 2 }}>NATIONAL</div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 4 }}>INDUSTRIAL SERVICES</div>
                </div>
              </div>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                <strong style={{ color: RED }}>National Industrial Services</strong> is a Belagavi-based steel supply and industrial fabrication company located in the heart of Udyambag's industrial belt. We specialize in supplying premium-grade MS Plates, MS Rounds, Structural Steel, and Structural Plates to construction firms, fabricators, and manufacturers across Karnataka and Goa.
              </p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                The shop offers oxyfuel cutting, CNC and manual plasma cutting, and fabrication. For custom work, send a drawing with the grade, thickness, quantities and any tolerances the part needs to meet.
              </p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.8, marginBottom: 36 }}>
                Contact the shop to confirm availability, process and turnaround for your specific job.
              </p>

            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}

function ContactPage({ quoteProduct }) {
  const [quoteForm, setQuoteForm] = useState({ name: "", product: quoteProduct || "", material: "", size: "", qty: "", due: "", drawing: "", details: "" });
  const [status, setStatus] = useState("");
  const preview = useRef(null);
  const message = buildQuote(quoteForm);
  const links = quoteLinks(message, PHONE);
  const quoteFields = [
    { key: "name", label: "Name or company", required: true, autoComplete: "organization" },
    { key: "product", label: "Product or service", required: true, placeholder: "E.g. profile cutting from a drawing" },
    { key: "material", label: "Material or grade", placeholder: "E.g. IS 2062 mild steel" },
    { key: "size", label: "Thickness or dimensions", placeholder: "E.g. 12 mm plate" },
    { key: "qty", label: "Quantity", placeholder: "E.g. 24 pieces or 3 tonnes" },
    { key: "due", label: "Need-by date", type: "date" },
    { key: "drawing", label: "Drawing number or revision", placeholder: "E.g. BRK-014 Rev B" },
  ];
  function updateField(key, value) {
    setQuoteForm(current => ({ ...current, [key]: value }));
    setStatus("");
  }

  async function copyQuote(event) {
    event.preventDefault();
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      recordContactIntent("quote_copy", "quote_form");
      setStatus("Copied. Paste it into WhatsApp or email and attach your drawing if needed.");
    } catch {
      preview.current.focus();
      preview.current.select();
      setStatus("Request selected. Use your device’s Copy command. Nothing has been sent.");
    }
  }

  return (
    <div style={{ background: DARKER, padding: "100px 20px 60px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ color: RED, fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>GET IN TOUCH</div>
          <h1 style={{ color: "#fff", fontSize: 38, fontWeight: 900, marginBottom: 12, letterSpacing: -0.5 }}>Contact Us</h1>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: 50, fontSize: 16 }}>Get in touch for quotes, orders, or any enquiries</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 24 }}>
          <AnimatedSection delay={0.1}>
            <div style={{ background: GLASS, border: "1px solid " + BORDER, borderRadius: 20, padding: 32, backdropFilter: "blur(10px)" }}>
              <h2 style={{ color: "#fff", fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Build a Quote Request</h2>
              <p style={{ color: "#cdd1db", lineHeight: 1.5, marginBottom: 20 }}>
                Include the drawing revision, grade, thickness and quantity if available. Choose WhatsApp or email to open your completed request. Attach your drawing there if you have one, then tap Send. Nothing is sent or stored by this website.
              </p>
              <form onSubmit={copyQuote}>
                {quoteFields.map(function(field) {
                  return <label className="quote-label" key={field.key}>{field.label}{field.required ? " *" : ""}
                    <input className="quote-input" type={field.type || "text"} required={field.required} maxLength={100} autoComplete={field.autoComplete} placeholder={field.placeholder} value={quoteForm[field.key]} onChange={event => updateField(field.key, event.target.value)} />
                  </label>;
                })}
                <label className="quote-label">Tolerances, finish or notes
                  <textarea className="quote-input" maxLength={400} rows={3} placeholder="E.g. deburr edges; two holes have tight tolerances" value={quoteForm.details} onChange={event => updateField("details", event.target.value)} />
                </label>
                <label className="quote-label">Quote message preview
                  <textarea className="quote-input" ref={preview} readOnly rows={5} value={message} placeholder="Enter your name and the product or service to build your message." />
                </label>
                {links ? <div className="nis-actionbar quote-channel-actions">
                  <button type="button" className="nis-action primary" onClick={() => { recordContactIntent("whatsapp_click", "quote_form"); window.open(links.whatsapp, "_blank", "noopener,noreferrer"); }}>Open in WhatsApp</button>
                  <button type="button" className="nis-action" onClick={() => { recordContactIntent("email_click", "quote_form"); window.location.assign(links.email); }}>Open email draft</button>
                </div> : <p className="nis-copy">Add your name and product or service to open a request.</p>}
                <button className="quote-copy quote-copy-alt" type="submit" disabled={!message}>Copy Quote Request</button>
                <p role="status" style={{ marginTop: 12, color: "#cdd1db", minHeight: 24 }}>{status}</p>
              </form>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div>
              <div style={{ background: GLASS, border: "1px solid " + BORDER, borderRadius: 20, padding: 32, marginBottom: 20, backdropFilter: "blur(10px)" }}>
                <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 24 }}>Visit Us</h2>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, lineHeight: 2 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
                    <span style={{ color: RED, marginTop: 4 }}><Icon type="mappin" size={18} /></span>
                    <span>350-3D, Near Khadarwadi Cross,<br />Khanapur Road, Udyambag,<br />Belagavi, Karnataka 590008</span>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ color: RED }}><Icon type="phone" size={18} /></span>
                    <a href={TEL} style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>+91 89046 08193</a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                  <a href={WA("Hi! I would like to know more about National Industrial Services.")} target="_blank" rel="noopener noreferrer" style={{ flex: 1, background: "#25D366", color: "#fff", padding: "14px", borderRadius: 12, fontWeight: 600, fontSize: 15, textDecoration: "none", textAlign: "center" }}>WhatsApp</a>
                  <a href={TEL} style={{ flex: 1, background: "linear-gradient(135deg, " + RED + ", " + REDLIGHT + ")", color: "#fff", padding: "14px", borderRadius: 12, fontWeight: 600, fontSize: 15, textDecoration: "none", textAlign: "center" }}>Call Now</a>
                </div>
              </div>
              <div style={{ background: GLASS, border: "1px solid " + BORDER, borderRadius: 20, overflow: "hidden", height: 220 }}>
                <iframe title="Location" src="https://maps.google.com/maps?q=15.83,74.52&z=15&output=embed" width="100%" height="220" style={{ border: 0 }} allowFullScreen loading="lazy" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}

const pageFromHash = () => navLinks.find(link => "#" + link.toLowerCase() === window.location.hash.toLowerCase()) || "Home";

export default function App() {
  var pageState = useState(pageFromHash);
  const [quoteProduct, setQuoteProduct] = useState("");
  var page = pageState[0];
  var setPage = pageState[1];
  var menuState = useState(false);
  var menuOpen = menuState[0];
  var setMenuOpen = menuState[1];
  var topRef = useRef(null);

  useEffect(() => {
    const update = () => { setPage(pageFromHash()); setQuoteProduct(""); setMenuOpen(false); };
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => { window.removeEventListener("hashchange", update); window.removeEventListener("popstate", update); };
  }, []);

  function navigate(p, product = "") {
    const hash = "#" + p.toLowerCase();
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    setPage(p);
    setQuoteProduct(product);
    setMenuOpen(false);
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div ref={topRef} style={{ fontFamily: "Inter, -apple-system, system-ui, sans-serif", background: DARKER, minHeight: "100vh", color: "#fff" }}>
      <style>{
        ".desktop-nav { display: flex; gap: 4px; align-items: center; }" +
        ".mobile-menu-btn { display: none; }" +
        "@media (max-width: 768px) {" +
        "  .desktop-nav { display: none !important; }" +
        "  .mobile-menu-btn { display: block !important; }" +
        "  .service-card { flex-direction: column !important; }" +
        "  .service-card .img-container { width: 100% !important; min-height: 200px !important; }" +
        "}" +
        "* { box-sizing: border-box; margin: 0; }" +
        "input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25); }" +
        ".form-input:focus { border-color: " + RED + " !important; }" +
        ".quote-label { display:block; color:#eef0f5; font-weight:650; margin-bottom:14px; }" +
        ".quote-input { display:block; color-scheme:dark; width:100%; border:1px solid #777e90; border-radius:9px; background:#161924; color:#fff; margin-top:4px; padding:10px 12px; font:inherit; min-height:44px; }" +
        ".quote-input::placeholder { color:#a7aebf; }" +
        ".quote-input:focus-visible, .quote-copy:focus-visible { outline:2px solid #f8df86; outline-offset:3px; }" +
        ".quote-copy { width:100%; border:0; border-radius:10px; min-height:48px; padding:10px; background:#25D366; color:#061a0c; font:inherit; font-weight:800; cursor:pointer; }" +
        ".quote-copy:disabled { background:#2d3443; color:#a7aebf; cursor:not-allowed; }" +
        ".product-card:hover img, .service-card:hover img { transform: scale(1.08); }" +
        ".product-card:hover, .feature-card:hover { border-color: rgba(212,43,43,0.3) !important; transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.3); }" +
        ".nav-btn:hover { color: #fff !important; }" +
        ".footer-link:hover { color: #fff !important; }" +
        ".wa-fab:hover { transform: scale(1.1); box-shadow: 0 6px 30px rgba(37,211,102,0.5); }" +
        ".btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(37,211,102,0.4) !important; }" +
        ".btn-outline:hover { background: " + RED + " !important; color: #fff !important; border-color: " + RED + " !important; }" +
        "html { scroll-behavior: smooth; }" +
        "@keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(10px); } }" +
        "@keyframes scroll { 0% { opacity:1; transform:translateY(0); } 100% { opacity:0; transform:translateY(10px); } }"
      }</style>
      <Header page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main-content">
      {page === "Home" && <HomePage navigate={navigate} startQuote={item => navigate("Contact", item)} />}
      {page === "Products" && <ProductsPage startQuote={item => navigate("Contact", item)} />}
      {page === "Services" && <ServicesPage startQuote={item => navigate("Contact", item)} />}
      {page === "About" && <AboutPage />}
      {page === "Contact" && <ContactPage key={quoteProduct} quoteProduct={quoteProduct} />}
      </main>
      <FooterSection navigate={navigate} />
      <WhatsAppFab />
      <MobileContactBar callLink={TEL} navigate={navigate} />
    </div>
  );
}
