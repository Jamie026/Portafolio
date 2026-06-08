import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { FiArrowLeft, FiCalendar, FiTag } from "react-icons/fi";
import { posts } from "../data/blog";

const md = {
    h1: ({ children }) => <h1 style={{ color: "var(--text-primary)", fontSize: "1.8rem", marginBottom: "0.8rem", marginTop: "2rem" }}>{children}</h1>,
    h2: ({ children }) => <h2 style={{ color: "var(--accent-cyan)", fontSize: "1.25rem", marginBottom: "0.6rem", marginTop: "2rem" }}>{children}</h2>,
    h3: ({ children }) => <h3 style={{ color: "var(--text-primary)", fontSize: "1.05rem", marginBottom: "0.5rem", marginTop: "1.5rem" }}>{children}</h3>,
    p: ({ children }) => <p style={{ color: "var(--text-secondary)", marginBottom: "1rem", lineHeight: 1.8 }}>{children}</p>,
    strong: ({ children }) => <strong style={{ color: "var(--text-primary)" }}>{children}</strong>,
    a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-cyan)" }}>{children}</a>,
    ul: ({ children }) => <ul style={{ paddingLeft: "1.4rem", marginBottom: "1rem" }}>{children}</ul>,
    ol: ({ children }) => <ol style={{ paddingLeft: "1.4rem", marginBottom: "1rem" }}>{children}</ol>,
    li: ({ children }) => <li style={{ color: "var(--text-secondary)", marginBottom: "0.3rem", lineHeight: 1.7 }}>{children}</li>,
    pre: ({ children }) => <pre style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-neon)", borderRadius: "10px", padding: "1.1rem", overflowX: "auto", marginBottom: "1.2rem" }}>{children}</pre>,
    code: ({ children, className }) => className
        ? <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.85em", color: "var(--accent-cyan)" }}>{children}</code>
        : <code style={{ background: "rgba(0,212,255,0.08)", color: "var(--accent-cyan)", padding: "2px 7px", borderRadius: "4px", fontFamily: "var(--font-mono)", fontSize: "0.87em" }}>{children}</code>,
    table: ({ children }) => <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "1.2rem" }}>{children}</table>,
    th: ({ children }) => <th style={{ padding: "0.5rem 0.8rem", border: "1px solid var(--border-neon)", color: "var(--accent-cyan)", background: "rgba(0,212,255,0.05)", fontSize: "0.88rem" }}>{children}</th>,
    td: ({ children }) => <td style={{ padding: "0.5rem 0.8rem", border: "1px solid var(--border-neon)", color: "var(--text-secondary)", fontSize: "0.88rem" }}>{children}</td>,
};

const pageVariants = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
};

export default function BlogPost() {
    const { slug } = useParams();
    const post = posts.find((p) => p.slug === slug);

    if (!post) return (
        <div style={{ paddingTop: "8rem", textAlign: "center", color: "var(--text-secondary)", minHeight: "80vh" }}>
            <p style={{ marginBottom: "1rem" }}>Post no encontrado.</p>
            <Link to="/blog" className="btn-neon">Volver al blog</Link>
        </div>
    );

    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
            style={{ paddingTop: "6rem", paddingBottom: "5rem", minHeight: "100vh" }}>
            <div className="container">
                <div style={{ maxWidth: "760px", margin: "0 auto" }}>
                    <Link to="/blog"
                        style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", marginBottom: "2rem", fontSize: "0.88rem", transition: "color 0.2s" }}
                        onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent-cyan)"}
                        onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}
                    >
                        <FiArrowLeft size={14} /> Volver al blog
                    </Link>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "var(--text-muted)", fontSize: "0.82rem" }}>
                            <FiCalendar size={12} /> {post.date}
                        </span>
                        {post.tags.map((tag) => (
                            <span key={tag} className="skill-badge purple" style={{ fontSize: "0.72rem" }}>
                                <FiTag size={9} /> {tag}
                            </span>
                        ))}
                    </div>

                    <h1 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", marginBottom: "0.6rem" }}>{post.title}</h1>
                    <div className="line-neon" style={{ marginBottom: "2.5rem" }} />

                    <div className="card-neon" style={{ padding: "clamp(1.2rem, 4vw, 2.5rem)" }}>
                        <ReactMarkdown components={md}>{post.content}</ReactMarkdown>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
