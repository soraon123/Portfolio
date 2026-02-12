import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutMe = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const lines = [
        "Hello, I'm Shruti Oraon,",
        "a B.Tech Computer Science undergraduate",
        "specializing in Data Science and DevOps.",

        "I build AI-powered applications using Large Language Models,",
        "develop RAG-based systems,",
        "and develop intelligent systems that transform data into actionable insights.",

        "My work is driven by structured problem-solving,",
        "continuous learning, and technical excellence."

    ];

    return (
        <section id="about" className="min-h-screen flex items-center justify-center px-8 py-20 bg-[var(--section-bg)]">
            <div ref={ref} className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-5xl md:text-6xl mb-4 text-[var(--heading)]">
                        TRACK 01.
                    </h2>
                    <h3 className="font-heading text-3xl md:text-4xl mb-6 text-[var(--heading)]">
                        ABOUT ME
                    </h3>
                    <div className="w-24 h-1 bg-[var(--accent)] mb-12" />

                    <div className="space-y-4">
                        {lines.map((line, index) => (
                            <motion.p
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="text-xl text-[var(--body)] leading-relaxed"
                            >
                                {line}
                            </motion.p>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutMe;
