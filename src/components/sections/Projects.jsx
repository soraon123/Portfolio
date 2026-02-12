import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Lightbulb, CheckCircle2 } from 'lucide-react';

const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [expandedTech, setExpandedTech] = useState({});
    const [expandedSolution, setExpandedSolution] = useState({});

    const toggleTech = (index) => {
        setExpandedTech(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const toggleSolution = (index) => {
        setExpandedSolution(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const projects = [
        {
            title: 'Brand Reputation Dashboard',
            image: '/project1.png',
            problem:
                'Brands are constantly mentioned across news platforms and social media, making it difficult to manually track sentiment and detect potential reputation risks in real time.',
            solution:
                'Developed an AI-powered dashboard that fetches live data from NewsAPI and Reddit API, performs sentiment analysis using TextBlob, generates summary insights using Groq LLM, and visualizes trends through charts and word clouds.',
            tech: ['Python', 'Streamlit', 'TextBlob', 'Groq API', 'NewsAPI', 'Reddit API'],
            github: 'https://github.com/soraon123/Brand_Reputation_Analyzer',
        },
        {
            title: 'Dynamic Threat Response System',
            image: '/project2.png',
            problem:
                'Traditional task managers require manual monitoring and do not provide automated threat detection, logging, or customizable system alerts.',
            solution:
                'Built a proactive monitoring system that detects high CPU usage processes based on user-defined thresholds, supports whitelisting, logs system events, and provides real-time visualization with automated response capabilities.',
            tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
            github: 'https://github.com/soraon123/Brand_Reputation_Analyzer',
        },
        {
            title: 'AI-Powered ATS Resume Scanner',
            image: '/project3.png',
            problem:
                'Many candidates get rejected by Applicant Tracking Systems (ATS) without understanding how well their resumes match job descriptions.',
            solution:
                'Developed a web-based ATS scanner that parses PDF resumes, compares them with job descriptions, calculates an ATS match score, and generates AI-powered feedback using Groq LLM. Implemented Git-based version control with branching strategies for feature development and code management, following structured development workflows.',
            tech: ['Python', 'Streamlit', 'Groq API', 'PDF Parser', 'Git', 'GitHub'],
            github: 'https://github.com/soraon123/ATS-Resume-Scanner',
        },
    ];

    return (
        <section id="projects" className="min-h-screen px-6 md:px-12 py-24 bg-[var(--bg)]">
            <div ref={ref} className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-heading text-5xl md:text-6xl mb-4 text-[var(--heading)]">
                        TRACK 04.
                    </h2>
                    <h3 className="font-heading text-3xl md:text-4xl mb-6 text-[var(--heading)]">
                        PROJECTS
                    </h3>
                    <div className="w-24 h-1 bg-[var(--accent)] mb-8 mx-auto" />
                    <p className="text-[var(--body)] text-lg max-w-2xl mx-auto">
                        Building intelligent solutions to real-world problems
                    </p>
                </motion.div>

                {/* Projects Grid - Side by Side */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.article
                            layout
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 + index * 0.1, duration: 0.6, layout: { duration: 0.3 } }}
                            className="group bg-[var(--card)] rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[var(--accent)]/20 flex flex-col h-full min-h-fit md:min-h-[550px] overflow-hidden"
                        >
                            {/* Project Image */}
                            <div className="relative h-48 overflow-hidden bg-[var(--section-bg)]">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-transparent to-transparent opacity-60" />
                                <span className="absolute top-3 right-3 text-xs font-bold text-white bg-[var(--accent)] px-3 py-1.5 rounded-full shadow-lg">
                                    0{index + 1}
                                </span>
                            </div>

                            {/* Card Content */}
                            <div className="p-6 flex flex-col flex-1">
                                {/* Project Title */}
                                <h4 className="font-heading text-xl text-[var(--heading)] group-hover:text-[var(--accent)] transition-colors mb-4">
                                    {project.title}
                                </h4>

                                {/* Problem */}
                                <div className="mb-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Lightbulb className="w-4 h-4 text-[var(--accent)]" />
                                        <h5 className="text-sm font-semibold text-[var(--heading)]">Problem</h5>
                                    </div>
                                    <p className="text-sm text-[var(--body)] leading-relaxed line-clamp-3">
                                        {project.problem}
                                    </p>
                                </div>

                                {/* Solution */}
                                <div className="mb-4 flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
                                        <h5 className="text-sm font-semibold text-[var(--heading)]">Solution</h5>
                                    </div>
                                    <motion.div layout>
                                        <p className={`text-sm text-[var(--body)] leading-relaxed ${expandedSolution[index] ? '' : 'line-clamp-3'}`}>
                                            {project.solution}
                                        </p>
                                        <motion.button
                                            layout
                                            onClick={() => toggleSolution(index)}
                                            className="text-xs text-[var(--accent)] font-medium mt-1 hover:underline flex items-center gap-1"
                                        >
                                            {expandedSolution[index] ? 'Show Less' : 'Read More'}
                                        </motion.button>
                                    </motion.div>
                                </div>

                                {/* Tech Stack */}
                                <div className="mb-4">
                                    <motion.div layout className="flex flex-wrap gap-1.5">
                                        {project.tech.slice(0, 4).map((tech, i) => (
                                            <motion.span
                                                layout
                                                key={i}
                                                className="px-2.5 py-1 bg-[var(--section-bg)] text-[var(--accent)] rounded-md text-xs font-medium"
                                            >
                                                {tech}
                                            </motion.span>
                                        ))}

                                        <AnimatePresence>
                                            {expandedTech[index] && (
                                                <>
                                                    {project.tech.slice(4).map((tech, i) => (
                                                        <motion.span
                                                            layout
                                                            key={`expanded-${i}`}
                                                            initial={{ opacity: 0, scale: 0.8 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            exit={{ opacity: 0, scale: 0.8 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="px-2.5 py-1 bg-[var(--section-bg)] text-[var(--accent)] rounded-md text-xs font-medium"
                                                        >
                                                            {tech}
                                                        </motion.span>
                                                    ))}
                                                </>
                                            )}
                                        </AnimatePresence>

                                        {/* Toggle Button */}
                                        {project.tech.length > 4 && (
                                            <motion.button
                                                onClick={() => toggleTech(index)}
                                                layout
                                                className="px-2.5 py-1 text-[var(--secondary)] text-xs hover:text-[var(--accent)] transition-colors flex items-center gap-1 group bg-[var(--section-bg)]/50 rounded-md"
                                            >
                                                <span>
                                                    {expandedTech[index] ? 'Show Less' : `+${project.tech.length - 4}`}
                                                </span>
                                                <motion.span
                                                    animate={{ rotate: expandedTech[index] ? 180 : 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="inline-block origin-center"
                                                >
                                                    {expandedTech[index] ? '−' : '+'}
                                                </motion.span>
                                            </motion.button>
                                        )}
                                    </motion.div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-3 border-t border-[var(--section-bg)] mt-auto">
                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center gap-1.5 text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors text-sm font-medium cursor-pointer"
                                    >
                                        <Github className="w-4 h-4" />
                                        <span>Code</span>
                                    </motion.a>

                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
