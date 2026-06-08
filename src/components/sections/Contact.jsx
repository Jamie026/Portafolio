import { motion } from "framer-motion";
import { FiMail, FiGithub, FiMapPin, FiDownload } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";

const info = [
    { icon: <FiMail size={17} />, label: "Email", value: "jaime.nunez@utec.edu.pe", href: "mailto:jaime.nunez@utec.edu.pe", color: "cyan" },
    { icon: <FiGithub size={17} />, label: "GitHub", value: "github.com/Jamie026", href: "https://github.com/Jamie026", color: "purple" },
    { icon: <FiMapPin size={17} />, label: "Ubicación", value: "Lima, Perú", href: null, color: "cyan" },
];

function InfoItem({ item }) {
    const isCyan = item.color === "cyan";
    return (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{
                width: "42px", height: "42px", borderRadius: "10px", flexShrink: 0,
                background: isCyan ? "rgba(0,212,255,0.08)" : "rgba(139,92,246,0.08)",
                border: "1px solid " + (isCyan ? "var(--border-neon)" : "var(--border-purple)"),
                display: "flex", alignItems: "center", justifyContent: "center",
                color: isCyan ? "var(--accent-cyan)" : "var(--accent-purple)",
            }}>
                {item.icon}
            </div>
            <div>
                <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--text-muted)" }}>{item.label}</p>
                {item.href
                    ? <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        style={{ color: "var(--text-primary)", fontSize: "0.92rem" }}>{item.value}</a>
                    : <span style={{ color: "var(--text-primary)", fontSize: "0.92rem" }}>{item.value}</span>
                }
            </div>
        </div>
    );
}

export default function Contact() {
    return (
        <section id="contacto" className="section-padding" style={{ background: "var(--bg-secondary)" }}>
            <div className="container">
                <SectionTitle
                    label="Contacto"
                    title="Trabajemos Juntos"
                    subtitle="¿Tienes un proyecto en mente? Estoy disponible para oportunidades freelance y roles full-time."
                />

                <div className="row g-5 align-items-start">
                    <div className="col-lg-5">
                        <motion.div
                            initial={{ opacity: 0, x: -35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55 }}
                            style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}
                        >
                            {info.map((item) => <InfoItem key={item.label} item={item} />)}

                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", marginTop: "0.5rem" }}>
                                <a
                                    href={"mailto:jaime.nunez@utec.edu.pe?subject=Contacto desde portafolio"}
                                    className="btn-neon-solid"
                                    style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}
                                >
                                    <FiMail size={15} /> Enviar mensaje
                                </a>
                                <a href="/cv/JamieAndreCV.pdf" download className="btn-neon">
                                    <FiDownload size={15} /> Descargar CV
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    <div className="col-lg-7">
                        <motion.div
                            initial={{ opacity: 0, x: 35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55 }}
                            className="card-neon"
                            style={{ padding: "2rem" }}
                        >
                            <h3 style={{ fontSize: "1.05rem", marginBottom: "0.6rem", color: "var(--text-primary)" }}>
                                ¿En qué puedo ayudarte?
                            </h3>
                            <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                                Desde arquitecturas backend y APIs REST hasta agentes de IA, apps en tiempo real e infraestructura Cloud.
                                Si tienes un reto técnico, hablemos.
                            </p>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                                {[
                                    "Desarrollo de APIs y microservicios",
                                    "Integración de IA en productos existentes",
                                    "Arquitectura Cloud (AWS / DigitalOcean)",
                                    "Sistemas en tiempo real con WebSockets",
                                    "Apps multiplataforma con Electron",
                                ].map((item) => (
                                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-cyan)", flexShrink: 0 }} />
                                        <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
