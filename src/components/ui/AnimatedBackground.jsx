import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animId;
        let angle = 0;

        const CYAN = "0, 212, 255";
        const PURPLE = "139, 92, 246";
        const COUNT = 90;
        const RADIUS = 280;
        const LINK_DIST = 130;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        resize();
        window.addEventListener("resize", resize);

        const pts = Array.from({ length: COUNT }, () => {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = RADIUS * (0.5 + Math.random() * 0.5);
            return {
                x0: r * Math.sin(phi) * Math.cos(theta),
                y0: r * Math.sin(phi) * Math.sin(theta),
                z0: r * Math.cos(phi),
                color: Math.random() > 0.5 ? CYAN : PURPLE,
                speed: 0.0002 + Math.random() * 0.0003,
            };
        });

        const project = (x, y, z, fov, cx, cy) => {
            const scale = fov / (fov + z);
            return { px: cx + x * scale, py: cy + y * scale, scale };
        };

        const draw = () => {
            const { width, height } = canvas;
            const cx = width / 2;
            const cy = height / 2;
            const fov = 500;

            ctx.clearRect(0, 0, width, height);

            angle += 0.0015;

            const projected = pts.map((p) => {
                const cosA = Math.cos(angle);
                const sinA = Math.sin(angle);
                const rx = p.x0 * cosA - p.z0 * sinA;
                const rz = p.x0 * sinA + p.z0 * cosA;
                return { ...project(rx, p.y0, rz, fov, cx, cy), color: p.color, z: rz };
            });

            projected.sort((a, b) => a.z - b.z);

            for (let i = 0; i < projected.length; i++) {
                for (let j = i + 1; j < projected.length; j++) {
                    const dx = projected[i].px - projected[j].px;
                    const dy = projected[i].py - projected[j].py;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < LINK_DIST) {
                        const alpha = (1 - dist / LINK_DIST) * 0.18;
                        ctx.beginPath();
                        ctx.moveTo(projected[i].px, projected[i].py);
                        ctx.lineTo(projected[j].px, projected[j].py);
                        ctx.strokeStyle = "rgba(" + CYAN + ", " + alpha + ")";
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            projected.forEach((p) => {
                const alpha = 0.3 + ((p.z + RADIUS) / (RADIUS * 2)) * 0.5;
                const size = 1.2 + ((p.z + RADIUS) / (RADIUS * 2)) * 1.5;
                ctx.beginPath();
                ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(" + p.color + ", " + alpha + ")";
                ctx.fill();
            });

            animId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                top: 0, left: 0,
                width: "100%", height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
}
