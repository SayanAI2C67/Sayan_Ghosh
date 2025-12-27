import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Linkedin, Instagram, Mail, Phone, MessageCircle } from 'lucide-react';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - opens email client
    const mailtoLink = `mailto:iemsayanghosh@gmail.com?subject=Portfolio Contact from ${formState.name}&body=${encodeURIComponent(formState.message)}%0A%0AFrom: ${formState.email}`;
    window.open(mailtoLink, '_blank');
  };

  const socialLinks = [
    { 
      name: 'LinkedIn', 
      icon: Linkedin, 
      url: 'https://www.linkedin.com/in/sayan-ghosh97/',
      color: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/50'
    },
    { 
      name: 'Instagram', 
      icon: Instagram, 
      url: 'https://www.instagram.com/sayan_ghosh97/',
      color: 'hover:text-[#E4405F] hover:border-[#E4405F]/50'
    },
    { 
      name: 'Email', 
      icon: Mail, 
      url: 'mailto:iemsayanghosh@gmail.com',
      color: 'hover:text-primary hover:border-primary/50'
    },
    { 
      name: 'WhatsApp', 
      icon: MessageCircle, 
      url: 'https://wa.me/918509067386',
      color: 'hover:text-[#25D366] hover:border-[#25D366]/50'
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative min-h-screen flex items-center px-6 md:px-12 py-32"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary/5 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-primary font-body">
            04 — Contact
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mt-4 tracking-tight">
            Let's Connect
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-muted-foreground font-body font-light mb-16 max-w-2xl"
        >
          Have a project in mind or just want to chat? I'd love to hear from you.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Name Field */}
            <div className="relative">
              <motion.label
                animate={{
                  y: focusedField === 'name' || formState.name ? -24 : 0,
                  scale: focusedField === 'name' || formState.name ? 0.85 : 1,
                  color: focusedField === 'name' ? 'hsl(213 94% 65%)' : 'hsl(240 5% 65%)',
                }}
                className="absolute left-0 top-4 text-sm font-body tracking-wide origin-left pointer-events-none transition-all duration-300"
              >
                Your Name
              </motion.label>
              <motion.input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                required
                className="w-full bg-transparent border-b-2 border-border/50 py-4 text-foreground font-body focus:border-primary outline-none transition-colors duration-300"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
              />
            </div>

            {/* Email Field */}
            <div className="relative">
              <motion.label
                animate={{
                  y: focusedField === 'email' || formState.email ? -24 : 0,
                  scale: focusedField === 'email' || formState.email ? 0.85 : 1,
                  color: focusedField === 'email' ? 'hsl(213 94% 65%)' : 'hsl(240 5% 65%)',
                }}
                className="absolute left-0 top-4 text-sm font-body tracking-wide origin-left pointer-events-none transition-all duration-300"
              >
                Email Address
              </motion.label>
              <motion.input
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
                className="w-full bg-transparent border-b-2 border-border/50 py-4 text-foreground font-body focus:border-primary outline-none transition-colors duration-300"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
              />
            </div>

            {/* Message Field */}
            <div className="relative">
              <motion.label
                animate={{
                  y: focusedField === 'message' || formState.message ? -24 : 0,
                  scale: focusedField === 'message' || formState.message ? 0.85 : 1,
                  color: focusedField === 'message' ? 'hsl(213 94% 65%)' : 'hsl(240 5% 65%)',
                }}
                className="absolute left-0 top-4 text-sm font-body tracking-wide origin-left pointer-events-none transition-all duration-300"
              >
                Your Message
              </motion.label>
              <motion.textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                rows={4}
                required
                className="w-full bg-transparent border-b-2 border-border/50 py-4 text-foreground font-body focus:border-primary outline-none transition-colors duration-300 resize-none"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: '0 0 40px -10px hsl(213 94% 65%)' }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full py-5 bg-gradient-to-r from-primary to-secondary rounded-sm overflow-hidden"
            >
              <span className="relative z-10 text-sm font-body font-medium tracking-widest uppercase text-primary-foreground flex items-center justify-center gap-3">
                Send Message
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-secondary to-primary"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Info Card */}
            <div className="p-8 rounded-lg border border-border/30 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-display font-semibold mb-6">Get in Touch</h3>
              <div className="space-y-5 text-muted-foreground font-body">
                <motion.a
                  href="mailto:iemsayanghosh@gmail.com"
                  whileHover={{ x: 5, color: 'hsl(0 0% 98%)' }}
                  className="flex items-center gap-4 cursor-pointer transition-colors group"
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </span>
                  iemsayanghosh@gmail.com
                </motion.a>
                <motion.a
                  href="tel:+918509067386"
                  whileHover={{ x: 5, color: 'hsl(0 0% 98%)' }}
                  className="flex items-center gap-4 cursor-pointer transition-colors group"
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                    <Phone className="w-5 h-5 text-secondary" />
                  </span>
                  +91 8509067386
                </motion.a>
                <motion.p
                  whileHover={{ x: 5, color: 'hsl(0 0% 98%)' }}
                  className="flex items-center gap-4 transition-colors"
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-accent/10">
                    📍
                  </span>
                  West Bengal, India
                </motion.p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-6">
                Find me online
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className={`w-14 h-14 flex items-center justify-center rounded-lg border border-border/30 bg-card/50 transition-all duration-300 ${social.color}`}
                    title={social.name}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/918509067386?text=Hi%20Sayan!%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px -5px #25D366' }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] rounded-lg text-white font-body font-medium tracking-wide transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </motion.a>

            {/* Availability Status */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-6 rounded-lg border border-primary/30 bg-primary/5"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 rounded-full bg-accent"
              />
              <div>
                <p className="font-body font-medium text-foreground">
                  Currently available
                </p>
                <p className="text-sm text-muted-foreground">
                  For internships & freelance work
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
