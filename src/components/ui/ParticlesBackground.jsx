import { useCallback, useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const options = {
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    interactivity: {
        events: {
            onHover: { enable: true, mode: "grab" },
            onClick: { enable: true, mode: "push" },
        },
        modes: {
            grab: { distance: 160, links: { opacity: 0.6 } },
            push: { quantity: 2 },
        },
    },
    particles: {
        color: { value: ["#00d4ff", "#8b5cf6"] },
        links: {
            color: "#00d4ff",
            distance: 150,
            enable: true,
            opacity: 0.12,
            width: 1,
        },
        move: {
            direction: "none",
            enable: true,
            outModes: { default: "bounce" },
            random: true,
            speed: 0.55,
            straight: false,
        },
        number: {
            density: { enable: true, area: 900 },
            value: 75,
        },
        opacity: { value: { min: 0.2, max: 0.55 } },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 2.5 } },
    },
    detectRetina: true,
};

export default function ParticlesBackground() {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => setInit(true));
    }, []);

    const onLoaded = useCallback(async () => {}, []);

    if (!init) return null;

    return <Particles id="tsparticles" particlesLoaded={onLoaded} options={options} />;
}
