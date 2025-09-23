import { motion } from 'motion/react';

export function AboutSection() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20 pt-20 sm:pt-24"
    >
      <div className="max-w-2xl text-center w-full">
        <motion.div
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 sm:mb-4 leading-tight">
            <span className="text-accent">./</span>Mohit Jain
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-4 sm:mb-6 px-2">
            Developer & Designer  
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="space-y-3 sm:space-y-4 text-left max-w-sm sm:max-w-md mx-auto mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-2">
            <span className="text-accent font-medium text-sm sm:text-base sm:min-w-[80px]">Location:</span>
            <span className="text-muted-foreground text-sm sm:text-base">New Delhi, India</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-2">
            <span className="text-accent font-medium text-sm sm:text-base sm:min-w-[80px]">Experience:</span>
            <span className="text-muted-foreground text-sm sm:text-base">5+ years</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-2">
            <span className="text-accent font-medium text-sm sm:text-base sm:min-w-[80px]">Focus:</span>
            <span className="text-muted-foreground text-sm sm:text-base">Design, Frontend,  Backend, ML, Software Architect </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-muted-foreground leading-relaxed text-sm sm:text-base px-2"
        >
          Passionate about creating elegant solutions to complex problems. 
          I specialize in building scalable web applications with modern technologies 
          and clean, maintainable code.
        </motion.p>
      </div>
    </motion.section>
  );
}