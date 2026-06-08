import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiGithub, FiExternalLink, FiLock } from "react-icons/fi";
import { projects } from "../data/projects";

const pageVariants = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
};

export default function ProjectDetail() {
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug);

    if (!project) return (
        <div style={{ paddingTop: "8rem", textAlign: "center", color: "var(--text-secondary)", minHeight: "80vh" }}>
            <p style={{ marginBottom: "1rem" }}>Proyecto no encontrado.</p>
            <Link to="/" className="btn-neon">Volver al inicio</Link>
        </div>
    );

    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
            style={{ paddingTop: "6rem", paddingBottom: "5rem", minHeight: "100vh" }}>
            <div className="container">
                <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                    <Link to="/#proyectos"
                        style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", marginBottom: "2rem", fontSize: "0.88rem", transition: "color 0.2s" }}
                        onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent-cyan)"}
                        onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}
                    >
                        <FiArrowLeft size={14} /> Volver
                    </Link>

                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
                        <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", fontSize: "0.82rem" }}>
                            {project.company + " · " + project.period}
                        </span>
                        {project.type === "production" && (
                            <span className="skill-badge" style={{ fontSize: "0.7rem" }}>En producción</span>
                        )}
                    </div>

                    <h1 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", marginBottom: "0.6rem" }}>{project.title}</h1>
                    <div className="line-neon" style={{ marginBottom: "2rem" }} />

                    {project.image && (
                        <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "2rem", border: "1px solid var(--border-neon)" }}>
                            <img src={project.image} alt={project.title} style={{ width: "100%", display: "block" }} />
                        </div>
                    )}

                    <div className="card-neon" style={{ padding: "1.8rem", marginBottom: "2rem" }}>
                        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1rem", margin: 0 }}>
                            {project.description}
                        </p>
                    </div>

                    <div style={{ marginBottom: "2rem" }}>
                        <p style={{ color: "var(--text-muted)", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.8rem", fontFamily: "var(--font-mono)" }}>
                            Stack tecnológico
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                            {project.tech.map((t) => <span key={t} className="skill-badge">{t}</span>)}
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", alignItems: "center" }}>
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-neon">
                                <FiGithub size={15} /> Ver en GitHub
                            </a>
                        )}
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-neon-solid">
                                <FiExternalLink size={15} /> Ver sitio
                            </a>
                        )}
                        {!project.githubUrl && !project.liveUrl && (
                            <span style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px", fontSize: "0.88rem" }}>
                                <FiLock size={13} /> Proyecto privado — en producción
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
