import { motion } from 'motion/react';

const contactInfo = [
  {
    label: "Email",
    value: "mohit99251@gmail.com",
    link: "mohit99251@gmail.com"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mohitcodes",
    link: "https://www.linkedin.com/in/mohitcodes/"
  },
  {
    label: "Phone",
    value: "+91 (700) 009-3578",
    link: "tel:+917000093578"
  }
];

export function ContactSection() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
    >
      <div className="max-w-2xl text-center w-full">
        <motion.h2
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl mb-6 sm:mb-8"
        >
          <span className="text-accent">./</span>contact
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-muted-foreground mb-8 sm:mb-12 leading-relaxed text-sm sm:text-base px-2"
        >
          Let's build something amazing together. Feel free to reach out for collaboration, 
          opportunities, or just to say hello.
        </motion.p>

        <div className="grid gap-3 sm:gap-4 max-w-lg mx-auto">
          {contactInfo.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.link}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01, x: 3 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 p-4 sm:p-5 border border-border rounded-lg bg-card hover:bg-accent/5 transition-all group min-h-[60px] sm:min-h-[auto]"
            >
              <span className="text-accent font-medium text-sm sm:text-base">{contact.label}</span>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors text-sm sm:text-base break-all sm:break-normal text-left sm:text-right">
                {contact.value}
              </span>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border"
        >
          <p className="text-xs sm:text-sm text-muted-foreground">
            © 2025 Mohit Jain. Built with React & Motion.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}