import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiCloud, FiShield, FiCpu, FiTool, FiServer } from "react-icons/fi";
import { skillCategories } from "../../data/skills";
import SectionTitle from "../ui/SectionTitle";

const icons = {
    frontend: <FiCode size={20} />,
    backend: <FiServer size={20} />,
    databases: <FiDatabase size={20} />,
    "cloud-devops": <FiCloud size={20} />,
    security: <FiShield size={20} />,
    "ai-ml": <FiCpu size={20} />,
    tools: <FiTool size={20} />,
};

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const card = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: "easeOut" } },
};

export default function Skills() {
    return (
        <section id="habilidades" className="section-padding" style={{ background: "var(--bg-secondary)" }}>
            <div className="container">
                <SectionTitle
                    label="Tech Stack"
                    title="Habilidades & Tecnologías"
                    subtitle="Stack técnico que aplico para construir soluciones robustas, escalables y seguras en producción."
                />

                <motion.div
                    className="row g-4"
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                >
                    {skillCategories.map((cat) => (
                        <div key={cat.id} className="col-sm-6 col-xl-4">
                            <motion.div
                                variants={card}
                                whileHover={{ y: -5, transition: { duration: 0.18 } }}
                                className="card-neon"
                                style={{ padding: "1.4rem", height: "100%" }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.1rem" }}>
                                    <span style={{ color: cat.color === "cyan" ? "var(--accent-cyan)" : "var(--accent-purple)" }}>
                                        {icons[cat.id]}
                                    </span>
                                    <h3 style={{ fontSize: "0.95rem", margin: 0, fontWeight: 700, color: "var(--text-primary)" }}>
                                        {cat.title}
                                    </h3>
                                </div>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                                    {cat.skills.map((s) => (
                                        <span key={s} className={"skill-badge" + (cat.color === "purple" ? " purple" : "")}>
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
