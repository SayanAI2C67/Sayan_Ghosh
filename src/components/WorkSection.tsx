import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
}

const WorkSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      title: '3D Portfolio Experience',
      description:
        'An immersive portfolio website featuring real-time 3D graphics, particle systems, and cinematic camera movements using Three.js and React.',
      tags: ['Three.js', 'React', 'WebGL', 'GSAP'],
      image: '🎭',
    },
    {
      title: 'AI Task Automation',
      description:
        'Smart workflow automation system that leverages AI to streamline repetitive tasks and boost productivity for development teams.',
      tags: ['Python', 'AI/ML', 'Automation', 'API'],
      image: '🤖',
    },
    {
      title: 'Interactive Data Viz',
      description:
        'Dynamic data visualization dashboard with real-time updates, smooth animations, and intuitive user interactions.',
      tags: ['D3.js', 'React', 'TypeScript', 'Framer Motion'],
      image: '📊',
    },
    {
      title: 'E-Commerce Platform',
      description:
        'Modern e-commerce solution with seamless checkout flow, payment integration, and responsive design.',
      tags: ['Next.js', 'Stripe', 'Tailwind', 'Prisma'],
      image: '🛍️',
    },
  ];

  return (
    <section
      id="work"
      ref={ref}
      className="relative min-h-screen flex items-center px-6 md:px-12 py-32"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-primary font-body">
            03 — Work
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mt-4 tracking-tight">
            Selected Projects
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-muted-foreground font-body font-light mb-16 max-w-2xl"
        >
          A curated selection of projects showcasing my expertise in frontend development,
          3D graphics, and creative problem-solving.
        </motion.p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * idx }}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-lg border border-border/30 bg-card hover:border-primary/30 transition-colors duration-500"
              >
                {/* Project Image/Visual */}
                <div className="relative h-64 md:h-72 overflow-hidden bg-gradient-to-br from-card to-muted/20">
                  {/* Animated background */}
                  <motion.div
                    animate={{
                      scale: hoveredProject === idx ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-gradient-mesh"
                  />

                  {/* Center icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                      animate={{
                        scale: hoveredProject === idx ? 1.3 : 1,
                        rotate: hoveredProject === idx ? 10 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="text-8xl"
                    >
                      {project.image}
                    </motion.span>
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Corner accents */}
                  <motion.div
                    animate={{ opacity: hoveredProject === idx ? 1 : 0 }}
                    className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary"
                  />
                  <motion.div
                    animate={{ opacity: hoveredProject === idx ? 1 : 0 }}
                    className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-secondary"
                  />
                </div>

                {/* Project Info */}
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-display font-semibold tracking-wide group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <motion.span
                      animate={{ x: hoveredProject === idx ? 0 : -10, opacity: hoveredProject === idx ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-primary text-2xl"
                    >
                      →
                    </motion.span>
                  </div>

                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                        className="px-3 py-1 text-xs tracking-wider uppercase text-muted-foreground border border-border/50 rounded-sm hover:border-primary/50 hover:text-primary transition-all duration-300"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Hover glow effect */}
                <motion.div
                  animate={{
                    opacity: hoveredProject === idx ? 0.5 : 0,
                  }}
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 100%, hsl(var(--primary) / 0.1), transparent 60%)',
                  }}
                />
              </motion.div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group px-8 py-4 border border-border/50 rounded-sm text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
          >
            View All Projects
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-block ml-3"
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkSection;
