import { FiGithub, FiMail } from "react-icons/fi";

const baseStyle = {
    color: "var(--text-muted)", fontSize: "1.25rem",
    transition: "color 0.25s, transform 0.25s",
    display: "inline-block",
};

function SocialLink({ href, icon, label }) {
    return (
        <a
            href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            style={baseStyle}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-cyan)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
            {icon}
        </a>
    );
}

export default function Footer() {
    return (
        <footer style={{ background: "var(--bg-secondary)", borderTop: "1px solid rgba(0,212,255,0.07)", padding: "2rem 0" }}>
            <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem" }}>
                <div style={{ display: "flex", gap: "1.4rem" }}>
                    <SocialLink href="https://github.com/Jamie026" icon={<FiGithub />} label="GitHub" />
                    <SocialLink href="mailto:jaime.nunez@utec.edu.pe" icon={<FiMail />} label="Email" />
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", margin: 0 }}>
                    {"© " + new Date().getFullYear() + " Jamie Andre Nuñez · Lima, Perú"}
                </p>
            </div>
        </footer>
    );
}
