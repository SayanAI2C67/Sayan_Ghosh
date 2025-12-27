import { motion } from 'framer-motion';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  const titleWords = ['Sayan', 'Ghosh'];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden"
    >
      {/* Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-6xl mx-auto text-center space-y-8 z-10">
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
          <span className="text-xs md:text-sm tracking-[0.4em] uppercase text-muted-foreground font-body font-light">
            B.Tech CSE (AI) · Creative Technologist
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
        </motion.div>

        {/* Main Title */}
        <div className="overflow-hidden">
          <motion.h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold tracking-tight leading-[0.9]">
            {titleWords.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block overflow-hidden mr-4 md:mr-8">
                {word.split('').map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    initial={{ y: 200, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4 + wordIndex * 0.2 + charIndex * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-body font-light max-w-4xl mx-auto leading-relaxed"
        >
          Building{' '}
          <span className="text-gradient font-medium">immersive web experiences</span>{' '}
          where design, motion, and technology converge.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-base md:text-lg text-muted-foreground/70 font-body font-light"
        >
          Specializing in modern frontend, 3D web, and AI-powered automation
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap gap-6 justify-center items-center pt-8"
        >
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 0 40px -10px hsl(var(--primary))' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('contact')}
            className="group relative px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-sm overflow-hidden"
          >
            <span className="relative z-10 text-sm font-body font-medium tracking-widest uppercase text-primary-foreground flex items-center gap-3">
              Let's Collaborate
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
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.span
            whileHover={{ scale: 1.05 }}
            className="px-6 py-4 text-xs tracking-widest text-muted-foreground font-body font-light border border-border/50 rounded-sm"
          >
            📍 West Bengal, India
          </motion.span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-xs tracking-widest text-muted-foreground uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
