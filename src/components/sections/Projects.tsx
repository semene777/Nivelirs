import { motion } from "framer-motion";
import { Building2, Users } from "lucide-react";
import { projects } from "@/data/projectsData";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Реалізовані проєкти
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Досвід корпоративного навчання у провідних компаніях України
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border border-border/50 rounded-xl bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                  {project.logo ? (
                    <img src={project.logo} alt={project.company} className="w-full h-full object-contain p-1" />
                  ) : (
                    <Building2 className="w-5 h-5 text-primary" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground text-lg">
                    {project.company}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.industry}
                  </p>
                  {project.size && (
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                      <Users className="w-4 h-4" />
                      <span>{project.size}</span>
                    </div>
                  )}
                </div>
              </div>

              <ul className="space-y-2">
                {project.projects.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground/80">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
