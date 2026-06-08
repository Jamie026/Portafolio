import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "../ui/ProjectCard";
import { projects } from "../../data/projects";

export default function Projects() {
    return (
        <section id="proyectos" className="section-padding">
            <div className="container">
                <SectionTitle
                    label="Proyectos"
                    title="Proyectos Destacados"
                    subtitle="Soluciones reales en producción — desde plataformas SaaS y apps de escritorio hasta buscadores con IA."
                />

                <div className="row g-4">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.slug}
                            className="col-md-6 col-xl-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.08 }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
