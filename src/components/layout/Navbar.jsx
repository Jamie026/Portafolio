import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";

const links = [
    { href: "/#proyectos", label: "Proyectos" },
    { href: "/#habilidades", label: "Habilidades" },
    { href: "/blog", label: "Blog" },
    { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [location]);

    return (
        <motion.header
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
                padding: "0.9rem 2rem",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                backdropFilter: scrolled ? "blur(22px)" : "none",
                background: scrolled ? "rgba(5, 5, 16, 0.92)" : "transparent",
                borderBottom: scrolled ? "1px solid rgba(0,212,255,0.08)" : "none",
                transition: "background 0.35s ease, border-color 0.35s ease",
            }}
        >
            <Link to="/" style={{ textDecoration: "none" }}>
                <span style={{
                    fontSize: "1.2rem", fontWeight: 800,
                    background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                }}>
                    Jamie Nuñez
                </span>
            </Link>

            <nav className="d-none d-md-flex" style={{ alignItems: "center", gap: "2rem" }}>
                {links.map((l) => (
                    <a key={l.href} href={l.href} className="nav-link-custom">{l.label}</a>
                ))}
                <a href="/cv/JamieAndreCV.pdf" download className="btn-neon"
                    style={{ padding: "0.38rem 1rem", fontSize: "0.83rem" }}>
                    <FiDownload size={13} /> CV
                </a>
            </nav>

            <button
                className="d-md-none"
                onClick={() => setOpen(!open)}
                style={{ background: "none", border: "none", color: "var(--accent-cyan)", fontSize: "1.4rem", cursor: "pointer", padding: "4px" }}
                aria-label="Menú"
            >
                {open ? <FiX /> : <FiMenu />}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: "absolute", top: "100%", left: 0, right: 0,
                            background: "rgba(5,5,16,0.97)", backdropFilter: "blur(22px)",
                            borderBottom: "1px solid rgba(0,212,255,0.1)",
                            padding: "1.5rem 2rem",
                            display: "flex", flexDirection: "column", gap: "1.3rem",
                        }}
                    >
                        {links.map((l) => (
                            <a key={l.href} href={l.href} className="nav-link-custom" style={{ fontSize: "1rem" }}>
                                {l.label}
                            </a>
                        ))}
                        <a href="/cv/JamieAndreCV.pdf" download className="btn-neon" style={{ width: "fit-content" }}>
                            <FiDownload size={14} /> Descargar CV
                        </a>
                    </motion.nav>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
