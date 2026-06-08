import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiGithub, FiExternalLink, FiLock } from "react-icons/fi";

export default function ProjectCard({ project }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -7 }}
            style={{ height: "100%" }}
        >
            <div className="card-neon" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
                {project.featured && (
                    <span style={{
                        position: "absolute", top: 14, right: 14,
                        background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))",
                        color: "#050510", fontSize: "0.62rem", fontWeight: 800,
                        padding: "2px 9px", borderRadius: "20px", letterSpacing: "0.6px",
                    }}>
                        DESTACADO
                    </span>
                )}

                <div style={{
                    height: "160px", borderRadius: "10px", marginBottom: "1.2rem",
                    overflow: "hidden", border: "1px solid var(--border-neon)",
                    background: project.image
                        ? "none"
                        : "linear-gradient(135deg, rgba(0,212,255,0.04), rgba(139,92,246,0.08))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                    {project.image
                        ? <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        : (
                            <div style={{ textAlign: "center" }}>
                                <FiLock size={28} style={{ color: "var(--accent-cyan)", opacity: 0.25, display: "block", margin: "0 auto 6px" }} />
                                <span style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>
                                    {project.type === "production" ? "en producción" : "</>"}
                                </span>
                            </div>
                        )
                    }
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                    <span style={{ color: "var(--accent-cyan)", fontSize: "0.77rem", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                        {project.company}
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{project.period}</span>
                </div>

                <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.6rem" }}>{project.title}</h3>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.86rem", lineHeight: 1.65, flex: 1, marginBottom: "1.1rem" }}>
                    {project.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "1.1rem" }}>
                    {project.tech.map((t) => (
                        <span key={t} className="skill-badge" style={{ fontSize: "0.7rem" }}>{t}</span>
                    ))}
                </div>

                <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", alignItems: "center" }}>
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                            className="btn-neon" style={{ fontSize: "0.8rem", padding: "0.35rem 0.85rem" }}>
                            <FiGithub size={13} /> GitHub
                        </a>
                    )}
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                            className="btn-neon-solid" style={{ fontSize: "0.8rem", padding: "0.35rem 0.85rem" }}>
                            <FiExternalLink size={13} /> Ver sitio
                        </a>
                    )}
                    <Link to={"/proyecto/" + project.slug}
                        style={{ color: "var(--text-muted)", fontSize: "0.78rem", marginLeft: "auto", transition: "color 0.2s" }}
                        onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent-cyan)"}
                        onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}
                    >
                        Ver más →
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
