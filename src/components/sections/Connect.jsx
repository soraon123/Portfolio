import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Github, Linkedin, Mail, Check } from 'lucide-react';

const Connect = () => {
    const [copied, setCopied] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const socials = [
        {
            icon: Github,
            label: 'GitHub',
            href: 'https://github.com/soraon123',
            color: 'hover:text-[var(--accent)]',
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            href: 'https://linkedin.com/in/shrutioraon',
            color: 'hover:text-[var(--accent)]',
        },
        {
            icon: Mail,
            label: 'Email',
            onClick: () => {
                navigator.clipboard.writeText('shrutioraon004@gmail.com');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            },
            color: 'hover:text-[var(--accent)]',
        },
    ];

    return (
        <section id="connect" className="min-h-screen flex items-center justify-center px-8 py-20 bg-[var(--section-bg)]">
            <div ref={ref} className="max-w-4xl w-full text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-5xl md:text-6xl mb-4 text-[var(--heading)]">
                        TRACK 05.
                    </h2>
                    <h3 className="font-heading text-3xl md:text-4xl mb-6 text-[var(--heading)]">
                        CONNECT WITH ME
                    </h3>
                    <div className="w-24 h-1 bg-[var(--accent)] mb-12 mx-auto" />

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-xl text-[var(--body)] mb-16 leading-relaxed"
                    >
                        Let's collaborate and create something amazing together.
                        Feel free to reach out through any of these platforms.
                    </motion.p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
                        {socials.map((social, index) => {
                            const Icon = social.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                                >
                                    {social.href ? (
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`group flex flex-col items-center gap-3 p-6 bg-[var(--card)] rounded-2xl hover:shadow-xl transition-all ${social.color}`}
                                        >
                                            <Icon className="w-10 h-10 text-[var(--body)] group-hover:scale-110 transition-transform" />
                                            <span className="text-sm font-medium text-[var(--body)]">{social.label}</span>
                                        </a>
                                    ) : (
                                        <button
                                            onClick={social.onClick}
                                            className={`group flex flex-col items-center gap-3 p-6 bg-[var(--card)] rounded-2xl hover:shadow-xl transition-all ${social.color} relative`}
                                        >
                                            <Icon className="w-10 h-10 text-[var(--body)] group-hover:scale-110 transition-transform" />
                                            <span className="text-sm font-medium text-[var(--body)]">{social.label}</span>
                                        </button>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Toast notification */}
                    <AnimatePresence>
                        {copied && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                                className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[var(--accent)] text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
                            >
                                <Check className="w-5 h-5" />
                                <span className="font-medium">Email copied ✨</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Connect;
