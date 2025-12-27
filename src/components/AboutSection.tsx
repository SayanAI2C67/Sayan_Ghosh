import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import profileImage from '@/assets/sayan-profile.jpeg';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: '2+', label: 'Years Coding' },
    { value: '15+', label: 'Projects Built' },
    { value: '5+', label: 'Technologies' },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen flex items-center px-6 md:px-12 py-32"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-primary font-body">
            01 — About
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mt-4 tracking-tight">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 md:gap-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-3 space-y-8"
          >
            <p className="text-xl md:text-2xl text-foreground/90 font-body font-light leading-relaxed">
              2nd-year B.Tech student in Computer Science & Engineering (AI) at{' '}
              <span className="text-primary font-medium">IEM Kolkata</span>, with a passion
              for pushing the boundaries of web technology.
            </p>
            <p className="text-lg text-muted-foreground font-body font-light leading-relaxed">
              I specialize in crafting interactive experiences that seamlessly blend modern
              frontend development, 3D graphics, and intelligent automation. My approach
              combines technical precision with refined aesthetics—building digital products
              that feel both powerful and effortless.
            </p>

            {/* Highlights */}
            <div className="pt-6 space-y-4">
              {[
                'Currently exploring Three.js, WebGL, and next-gen web technologies',
                'Open to internships and freelance opportunities',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    className="w-2 h-2 bg-primary rounded-full"
                  />
                  <span className="text-muted-foreground font-body text-sm tracking-wide">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex gap-12 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="block text-4xl md:text-5xl font-display font-bold text-gradient"
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-xs tracking-widest uppercase text-muted-foreground mt-2 block">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-2"
          >
            <div className="relative group perspective-1000">
              {/* Animated rotating rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-6 border-2 border-primary/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-10 border border-secondary/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-14 border border-accent/10 rounded-full"
              />

              {/* Glow effects */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Main image container with 3D effect */}
              <motion.div
                whileHover={{ 
                  rotateY: 10, 
                  rotateX: -5,
                  scale: 1.02,
                }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl border-2 border-primary/30 bg-card shadow-2xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Profile image */}
                <img
                  src={profileImage}
                  alt="Sayan Ghosh"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />

                {/* Animated gradient overlay */}
                <motion.div
                  animate={{
                    background: [
                      'linear-gradient(45deg, hsl(213 94% 65% / 0.1), transparent 50%, hsl(271 81% 56% / 0.1))',
                      'linear-gradient(225deg, hsl(271 81% 56% / 0.1), transparent 50%, hsl(213 94% 65% / 0.1))',
                      'linear-gradient(45deg, hsl(213 94% 65% / 0.1), transparent 50%, hsl(271 81% 56% / 0.1))',
                    ],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute inset-0"
                />

                {/* Shine effect */}
                <motion.div
                  initial={{ x: '-100%', opacity: 0 }}
                  whileHover={{ x: '100%', opacity: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent skew-x-12"
                />

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-primary rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-secondary rounded-br-2xl" />

                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
              </motion.div>

              {/* Floating name tag */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-card/90 backdrop-blur-sm border border-border/50 rounded-full shadow-lg"
              >
                <span className="text-sm font-display font-semibold text-gradient">
                  Sayan Ghosh
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
