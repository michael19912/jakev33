import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const experiences = [
  {
    title: 'Senior Software Engineer',
    company: 'inoxoft',
    image: '/cognizant.png',
    period: 'Sep 2022 - Nov 2025',
    location: 'Hyderabad, India · On-site',
    description:
      'Delivered scalable full stack platforms and data driven systems, supporting 100k+ users with high performance APIs and reliable cloud infrastructure. Specialized in modern frontend frameworks, backend services, search and analytics optimization and automated CI/CD pipelines for production grade applications.',
    achievements: [
      'Built and scaled full stack applications using React, Angular, Svelte (frontend) and Node.js, NestJS, Django (backend), supporting 100k+ monthly users with sub 200ms API response times.',
      'Improved search accuracy and content relevance by 30%+ using PostgreSQL, Elasticsearch, NLP and LLM based text analysis.',
      'Designed Docker based microservices deployed on AWS, achieving 99.9% uptime while reducing infrastructure costs by 20% through efficient resource utilization.',
      'Implemented CI/CD pipelines with GitHub Actions, Jest and Cypress, cutting release cycles from days to under 1 hour and reducing production bugs by 30%.',
      'Led cross functional collaboration, conducted code reviews and introduced best practices that resolved overall code maintainability and onboarding speed.',
    ],
    technologies: [
      'SQL',
      'Python',
      'Looker (PLX)',
      'BigQuery',
      'ETL Automation',
      'Google Apps Script',
      'Power BI',
      'GCP',
      'Data Quality & Monitoring',
      'GenAI-assisted Automation',
    ],
  },
  {
    title: 'Full Stack Engineer',
    company: 'AllianceTek',
    image: '/atharvo.png',
    period: 'Aus 2018 – Nov 2021',
    location: 'Karnataka, India',
    description:
      'Delivered responsive, high performance web applications for enterprise and startup clients across fintech, healthcare and ecommerce. Specialized in scalable frontends, optimized APIs, secure SaaS architectures and mentoring teams to build clean, reliable and compliant production systems.',
    achievements: [
      'Built responsive, high performance applications using React, Next.js, Vue.js, Nuxt.js, Node.js, Laravel, supporting enterprise and startup clients across fintech, healthcare, and ecommerce. ',
      'Developed REST and GraphQL APIs handling thousands of concurrent requests, optimizing backend performance with Redis caching and database indexing.',
      'Contributed to SaaS platforms serving regulated industries, implementing secure authentication, audit logging and data protection standards.',
      'Mentored junior developers, assisted with complex debugging and promoted clean coding practices, improving team velocity and reducing rework.',
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Jupyter',
      'Feature Engineering',
      'Model Evaluation',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: '10Com Web Development',
    image: '/hackerearth.png',
    period: 'May 2016 – May 2018',
    location: 'Bengaluru, Karnataka, India · Remote',
    description:
      'Delivered interactive, mobile first web applications with modern UI frameworks, improving user engagement and conversions. Specialized in frontend–backend integration, performance optimization and ongoing maintenance to ensure fast, accessible and reliable client websites.',
    achievements: [
      'Delivered interactive, mobile first web applications using Bootstrap, Tailwind CSS, React, jQuery, improving client engagement and conversion rates.',
      'Integrated frontend interfaces with Node.js/Express APIs and MySQL/PostgreSQL databases, ensuring reliable data flow and performance.',
      'Maintained and optimized client websites, resolving browser compatibility issues, improving accessibility and achieving 20–40% faster load times.',
    ],
    technologies: [
      'Algorithms',
      'Data Structures',
      'Problem Design',
      'Complexity Analysis',
      'Competitive Programming',
    ],
  },
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedCards, setExpandedCards] = useState<number[]>([]);

  const toggleCard = (index: number) => {
    setExpandedCards(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="experience" className="py-24 relative bg-secondary/20" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          {/* <p className="text-muted-foreground max-w-2xl mx-auto">
            From data analytics to automation and ML-driven insights, here’s my experience delivering business value with scalable solutions.
          </p> */}
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-[34px] md:left-[46px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent rounded-full shadow-[0_0_12px_rgba(var(--primary-rgb),0.25)]" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isExpanded = expandedCards.includes(index);

              return (
                <motion.div
                  key={exp.company + exp.period}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-20 md:pl-28"
                >
                  <div className="absolute left-[27px] md:left-[39px] top-0 w-4 h-4 rounded-full bg-background border-[3px] border-primary z-10 shadow-[0_0_12px_rgba(var(--primary-rgb),0.5)] animate-pulse-glow" />

                  {/* Horizontal Connector Line */}
                  <div className="absolute left-[43px] md:left-[55px] top-6 w-8 md:w-12 h-[2px] bg-gradient-to-r from-primary to-transparent rounded-full opacity-60" />

                  <motion.div
                    className={`glass-card overflow-hidden transition-all duration-300 hover:border-primary/40 ${isExpanded ? 'border-primary/40 bg-secondary/40' : ''
                      }`}
                    whileHover={{ scale: 1.005 }}
                    layout
                  >
                    <div className="p-6 md:p-8">
                      <div className="flex items-start gap-4 md:gap-6 mb-6">
                        {/* Logo Container */}
                        <div className="shrink-0">
                          {/* <div className="w-20 h-16 md:w-24 md:h-18 rounded-xl bg-transparent flex items-center justify-center">
                            {exp.image ? (
                              <img
                                src={exp.image}
                                alt={exp.company}
                                className="w-full h-full object-contain p-0"
                              />
                            ) : null}
                          </div> */}
                        </div>

                        {/* Title & Company */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-lg md:text-xl font-bold text-foreground leading-tight mb-1">
                            {exp.title}
                          </h3>
                          <h4 className="text-base font-semibold text-primary mb-2">
                            {exp.company}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs md:text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              📅 {exp.period}
                            </span>
                            {/* {exp.location && (
                              <span className="flex items-center gap-1.5">
                                🌍 {exp.location}
                              </span>
                            )} */}
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      <button
                        onClick={() => toggleCard(index)}
                        className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
                      >
                        {isExpanded ? 'Show Less' : 'Key Achievements & Skills'}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
                            }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 md:px-8 pb-8 pt-0 space-y-6 border-t border-border/50 mt-2">
                            {/* Achievements */}
                            <div className="pt-6">
                              <h5 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                                <span className="text-primary">⚡</span> Key Achievements
                              </h5>
                              <ul className="space-y-2">
                                {exp.achievements.map((achievement, i) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                                    <span>{achievement}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Technologies */}
                            {/* <div>
                              <h5 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                                <span className="text-primary">💻</span> Technologies Used
                              </h5>
                              <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-3 py-1 text-xs rounded-full bg-secondary/50 text-foreground border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-colors"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div> */}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
