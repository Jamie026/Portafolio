import { motion } from "framer-motion";
import { FiGithub, FiMail, FiDownload, FiArrowDown } from "react-icons/fi";
import AnimatedBackground from "../ui/AnimatedBackground";

const stack = ["Node.js", "React", "Python", "AWS", "Docker", "Socket.io", "LangChain"];

const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay: delay || 0, ease: "easeOut" },
});

export default function Hero() {
    return (
        <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: "5rem", paddingBottom: "4rem" }}>
            <AnimatedBackground />

            <div style={{ position: "absolute", top: "15%", left: "5%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 65%)", pointerEvents: "none", zIndex: 0 }} />
            <div style={{ position: "absolute", bottom: "10%", right: "8%", width: "380px", height: "380px", background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 65%)", pointerEvents: "none", zIndex: 0 }} />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                <div className="row">
                    <div className="col-lg-9 col-xl-8">

                        <motion.span {...fadeUp(0.15)} style={{
                            display: "inline-block",
                            background: "rgba(0, 212, 255, 0.08)",
                            border: "1px solid rgba(0, 212, 255, 0.2)",
                            color: "var(--accent-cyan)",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            letterSpacing: "2.5px",
                            textTransform: "uppercase",
                            padding: "4px 14px",
                            borderRadius: "20px",
                            marginBottom: "0.6rem",
                        }}>
                            Desarrollador Full Stack
                        </motion.span>

                        <motion.h1 {...fadeUp(0.28)} style={{ fontSize: "clamp(2.6rem, 7vw, 5.2rem)", fontWeight: 900, lineHeight: 1.08, marginTop: "0.4rem", marginBottom: "0.4rem" }}>
                            Jamie Andre{" "}
                            <span className="gradient-text">Nuñez</span>
                        </motion.h1>

                        <motion.p {...fadeUp(0.42)} style={{ fontSize: "clamp(1rem, 2.2vw, 1.35rem)", color: "var(--text-secondary)", marginBottom: "1.4rem", fontWeight: 400 }}>
                            Desarrollador{" "}
                            <span style={{ color: "var(--accent-purple)", fontWeight: 600 }}>Full Stack</span>
                            {" · "}
                            <span style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>Cloud & DevOps</span>
                            {" · "}
                            <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>IA</span>
                        </motion.p>

                        <motion.p {...fadeUp(0.54)} style={{ color: "var(--text-secondary)", fontSize: "1rem", maxWidth: "560px", lineHeight: 1.75, marginBottom: "2rem" }}>
                            Especializado en arquitecturas backend robustas con Node.js y Python, procesamiento en tiempo real, infraestructura Cloud y agentes de IA. Actualmente estudiante de Sistemas de la Información en UTEC, Lima.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
                            style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "2.2rem" }}
                        >
                            {stack.map((t, i) => (
                                <motion.span key={t}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.65 + i * 0.07 }}
                                    className="skill-badge"
                                >
                                    {t}
                                </motion.span>
                            ))}
                        </motion.div>

                        <motion.div {...fadeUp(0.9)} style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", alignItems: "center" }}>
                            <a href="#proyectos" className="btn-neon-solid">Ver Proyectos</a>
                            <a href="/cv/JamieAndreCV.pdf" download className="btn-neon">
                                <FiDownload size={15} /> Descargar CV
                            </a>
                            <div style={{ display: "flex", gap: "0.85rem", marginLeft: "0.3rem" }}>
                                {[
                                    { href: "https://github.com/Jamie026", icon: <FiGithub />, label: "GitHub" },
                                    { href: "mailto:jaime.nunez@utec.edu.pe", icon: <FiMail />, label: "Email" },
                                ].map(({ href, icon, label }) => (
                                    <a key={label} href={href}
                                        target={href.startsWith("http") ? "_blank" : undefined}
                                        rel="noopener noreferrer" aria-label={label}
                                        style={{ color: "var(--text-muted)", fontSize: "1.35rem", transition: "color 0.25s, transform 0.25s", display: "inline-block" }}
                                        onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-cyan)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.transform = "translateY(0)"; }}
                                    >
                                        {icon}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
                    style={{ position: "absolute", bottom: "-1.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}
                >
                    <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                        <FiArrowDown size={18} style={{ color: "var(--text-muted)" }} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
