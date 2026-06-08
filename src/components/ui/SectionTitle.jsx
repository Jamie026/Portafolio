import { motion } from "framer-motion";

export default function SectionTitle({ label, title, subtitle }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            style={{ marginBottom: "3rem" }}
        >
            {label && (
                <span style={{
                    display: "inline-block",
                    background: "rgba(0, 212, 255, 0.08)",
                    border: "1px solid rgba(0, 212, 255, 0.2)",
                    color: "var(--accent-cyan)",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    padding: "3px 10px",
                    borderRadius: "20px",
                    marginBottom: "0.8rem",
                }}>
                    {label}
                </span>
            )}
            <h2 style={{
                fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)",
                display: "block",
                marginBottom: "0.6rem",
            }}>
                {title}
            </h2>
            <div className="line-neon" />
            {subtitle && (
                <p style={{ color: "var(--text-secondary)", maxWidth: "580px", marginTop: "0.6rem", fontSize: "0.97rem" }}>
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}
