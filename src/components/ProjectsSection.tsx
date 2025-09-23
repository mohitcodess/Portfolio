import { motion } from 'motion/react';

const projects = [
  {
    title: "SAAS for Pharmacy",
    description: "Created a Robust Software as a Service for Pharmacy to manage their inventory and sales with real time analytics and a admin dashboard.",
    technologies: ["React", "TypeScript", "Django", "Tailwind", "SQL"],
    
    status: "Completed"
  },
  {
    title: "URL Shortener",
    description: "Developed a system that converts long links into concise, shareable URLs with efficient redirection, usage tracking, and a seamless user experience.",
    technologies: ["React", "Node.js", "Redis", "Tailwind"],
    
    status: "Completed"
  },
  {
    title: "Motion Simulator",
    description: "Designed an interactive simulation environment with realistic motion, precise collision handling, intuitive user controls, and smooth performance for an engaging experience.",
    technologies: ["PyMonk", "Pygame", "Math"],
    
    status: "Completed"
  },
  
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with modern web technologies, featuring smooth animations and responsive design.",
    technologies: ["React", "Motion", "Tailwind", "TypeScript"],
    
    status: "In-Development"
  }
];

export function ProjectsSection() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="min-h-screen px-4 sm:px-6 py-16 sm:py-20"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ x: -20 }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl mb-8 sm:mb-12"
        >
          <span className="text-accent">./</span>projects
        </motion.h2>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -2 }}
              className="border border-border rounded-lg p-4 sm:p-6 bg-card hover:bg-accent/5 transition-all cursor-pointer group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-2">
                <h3 className="text-lg sm:text-xl text-accent group-hover:text-accent/80 transition-colors leading-tight flex-1">
                  {project.title}
                </h3>
                <span className={`px-2 py-1 text-xs rounded-full self-start ${
                  project.status === 'Completed' 
                    ? 'bg-accent/10 text-accent border border-accent/20' 
                    : 'bg-muted text-muted-foreground border border-border'
                }`}>
                  {project.status}
                </span>
              </div>
              
              <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

             
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}