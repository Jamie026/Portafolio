import { motion } from "framer-motion";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import Contact from "../components/sections/Contact";

const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.4 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
};

export default function Home() {
    return (
        <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <Hero />
            <Projects />
            <Skills />
            <Contact />
        </motion.div>
    );
}
