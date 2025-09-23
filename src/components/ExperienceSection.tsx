import { motion } from 'motion/react';

const experiences = [
  {
    title: "Analyst 2",
    company: "Deloitte Consulting",
    period: "2024 - Present",
    description: "Led the development of a Sophisticated Database Architecture Development for one of the Top Fortune 500 Company. Implemented ETL Pipelines  and improved performance by 40%.",
    technologies: ["SQL", "Python", "Databases", "Matillion"]
  },
  {
    title: "Software Intern",
    company: "Digimonk Technologies",
    period: "Jan 2023 - May 2023",
    description: "Built end-to-end solutions using Node.js and React. Designed and implemented RESTful APIs and real-time features using WebSockets.",
    technologies: ["Node.js", "React", "MongoDB", "Socket.io"]
  },
  {
    title: "Masters's Degree In Computer Science",
    company: "Birla Institute of Technology ",
    period: "2022 - May 2024",
    description: "Master’s graduate with expertise in AI/ML, skilled in applying advanced algorithms to solve real-world problems.",
    technologies: ["Node.js", "React", "MongoDB", "Socket.io"]
  }

  
];

export function ExperienceSection() {
  return (
    <motion.section
      id="experience"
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
          <span className="text-accent">./</span>experience & education
        </motion.h2>

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-border rounded-lg p-4 sm:p-6 bg-card hover:bg-accent/5 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-1 sm:gap-3">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl text-accent leading-tight">{exp.company}</h3>
                  <p className="text-muted-foreground text-sm sm:text-base mt-1">{exp.title}</p>
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground shrink-0 mt-1 sm:mt-0">
                  {exp.period}
                </span>
              </div>
              
              <p className="text-foreground mb-4 leading-relaxed text-sm sm:text-base">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 sm:px-3 py-1 text-xs bg-accent/10 text-accent rounded-full border border-accent/20"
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