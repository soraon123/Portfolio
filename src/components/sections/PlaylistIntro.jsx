import { motion } from 'framer-motion';

const PlaylistIntro = () => {
    const playlist = [
        { id: 'about', number: '01', label: 'About Me' },
        { id: 'info', number: '02', label: 'Personal Info' },
        { id: 'resume', number: '03', label: 'Resume' },
        { id: 'projects', number: '04', label: 'Projects' },
        { id: 'connect', number: '05', label: 'Connect With Me' },
    ];

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section className="min-h-screen flex items-center px-6 md:px-12 py-20 bg-[var(--bg)]">
            <div className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-12 items-stretch">
                {/* Left - Avatar - Full Height */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative h-full min-h-[350px] md:min-h-[600px] flex items-center justify-center"
                >
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative w-full h-full max-w-md"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] rounded-3xl blur-2xl opacity-20" />
                        <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="/avatar2.png"
                                alt="Portfolio Avatar"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                </motion.div>

                {/* Right - Playlist */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    className="flex flex-col justify-center"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mb-8"
                    >
                        <h1 className="font-heading text-5xl md:text-6xl text-[var(--heading)] leading-tight">
                            THE CONTENT
                        </h1>
                        <h2 className="font-heading text-6xl md:text-7xl text-[var(--heading)] mt-2">
                            PLAYLIST
                        </h2>
                        <p className="text-sm text-[var(--secondary)] mt-4 uppercase tracking-wider">
                            5 tracks
                        </p>
                    </motion.div>

                    <nav className="space-y-3">
                        {playlist.map((item, index) => (
                            <motion.button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                whileHover={{ x: 8, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full text-left px-6 py-4 rounded-xl bg-[var(--card)] hover:bg-[var(--accent)] hover:text-white transition-all duration-300 flex items-center gap-4 group shadow-sm hover:shadow-lg"
                            >
                                <span className="text-lg font-bold text-[var(--accent)] group-hover:text-white/80 transition-colors">
                                    {item.number}.
                                </span>
                                <span className="text-lg font-medium text-[var(--heading)] group-hover:text-white transition-colors">
                                    {item.label}
                                </span>
                            </motion.button>
                        ))}
                    </nav>
                </motion.div>
            </div>
        </section>
    );
};

export default PlaylistIntro;
