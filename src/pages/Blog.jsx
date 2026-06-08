import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCalendar, FiTag, FiArrowRight } from "react-icons/fi";
import { posts } from "../data/blog";
import SectionTitle from "../components/ui/SectionTitle";

const pageVariants = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
};

export default function Blog() {
    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
            style={{ paddingTop: "6rem", paddingBottom: "5rem", minHeight: "100vh" }}>
            <div className="container">
                <SectionTitle
                    label="Blog"
                    title="Artículos Técnicos"
                    subtitle="Experiencias, decisiones de diseño y aprendizajes reales construyendo sistemas en producción."
                />

                <div className="row g-4">
                    {posts.map((post, i) => (
                        <div key={post.slug} className="col-md-6 col-lg-4">
                            <motion.div
                                initial={{ opacity: 0, y: 28 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <Link to={"/blog/" + post.slug} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                                    <div className="card-neon" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "0.8rem", color: "var(--text-muted)", fontSize: "0.78rem" }}>
                                            <FiCalendar size={12} /> {post.date}
                                        </div>
                                        <h3 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.65rem", fontWeight: 600, lineHeight: 1.45 }}>
                                            {post.title}
                                        </h3>
                                        <p style={{ color: "var(--text-secondary)", fontSize: "0.86rem", lineHeight: 1.65, flex: 1, marginBottom: "1rem" }}>
                                            {post.excerpt}
                                        </p>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                                                {post.tags.map((tag) => (
                                                    <span key={tag} className="skill-badge purple" style={{ fontSize: "0.7rem" }}>
                                                        <FiTag size={9} /> {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <span style={{ color: "var(--accent-cyan)", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap" }}>
                                                Leer <FiArrowRight size={13} />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
