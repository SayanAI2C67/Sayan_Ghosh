import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: '⚡',
      color: 'primary',
      skills: ['React & Next.js', 'Modern JavaScript', 'Tailwind CSS', 'TypeScript'],
      featured: true,
    },
    {
      title: '3D & Motion',
      icon: '🎨',
      color: 'secondary',
      skills: ['Three.js & WebGL', 'GSAP Animation', 'Framer Motion', 'PBR Rendering'],
      featured: true,
    },
    {
      title: 'AI & Automation',
      icon: '🤖',
      color: 'accent',
      skills: ['AI Integration', 'Workflow Design', 'Smart Systems', 'ML Basics'],
      featured: true,
    },
    {
      title: 'Core Programming',
      icon: '💻',
      color: 'muted',
      skills: ['Python', 'Java', 'C/C++'],
      featured: false,
    },
    {
      title: 'Web Fundamentals',
      icon: '🌐',
      color: 'muted',
      skills: ['HTML5', 'CSS3', 'ES6+'],
      featured: false,
    },
    {
      title: 'Design Tools',
      icon: '✨',
      color: 'muted',
      skills: ['UI/UX Principles', 'Visual Design', 'Prototyping'],
      featured: false,
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'border-primary/30 hover:border-primary/60 hover:shadow-[0_0_30px_-10px_hsl(var(--primary))]';
      case 'secondary':
        return 'border-secondary/30 hover:border-secondary/60 hover:shadow-[0_0_30px_-10px_hsl(var(--secondary))]';
      case 'accent':
        return 'border-accent/30 hover:border-accent/60 hover:shadow-[0_0_30px_-10px_hsl(var(--accent))]';
      default:
        return 'border-border/30 hover:border-border/60';
    }
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="relative min-h-screen flex items-center px-6 md:px-12 py-32"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-primary font-body">
            02 — Skills
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mt-4 tracking-tight">
            Capabilities
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-muted-foreground font-body font-light mb-16 max-w-2xl"
        >
          A focused toolkit for building modern, performant web experiences.
        </motion.p>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              onMouseEnter={() => setHoveredSkill(category.title)}
              onMouseLeave={() => setHoveredSkill(null)}
              className={`
                group relative p-8 rounded-lg border bg-card/50 backdrop-blur-sm
                transition-all duration-500 cursor-pointer
                ${getColorClasses(category.color)}
                ${category.featured ? 'md:p-10' : ''}
              `}
            >
              {/* Icon */}
              <motion.span
                animate={{
                  scale: hoveredSkill === category.title ? 1.2 : 1,
                  rotate: hoveredSkill === category.title ? 10 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="text-4xl block mb-6"
              >
                {category.icon}
              </motion.span>

              {/* Title */}
              <h3
                className={`text-xl font-display font-semibold mb-4 tracking-wide ${
                  category.featured ? 'text-foreground' : 'text-foreground/80'
                }`}
              >
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.05 + idx * 0.1 }}
                    className="flex items-center gap-3 text-muted-foreground font-body text-sm"
                  >
                    <motion.span
                      animate={{
                        scale: hoveredSkill === category.title ? [1, 1.5, 1] : 1,
                      }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className={`w-1.5 h-1.5 rounded-full ${
                        category.featured ? 'bg-primary' : 'bg-muted-foreground/50'
                      }`}
                    />
                    {skill}
                  </motion.li>
                ))}
              </ul>

              {/* Hover gradient overlay */}
              <motion.div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, hsl(var(--${category.color}) / 0.05), transparent 70%)`,
                }}
              />

              {/* Featured badge */}
              {category.featured && (
                <div className="absolute top-4 right-4">
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-xs tracking-widest uppercase text-primary/60"
                  >
                    Core
                  </motion.span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
