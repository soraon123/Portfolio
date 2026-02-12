import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';

const MainLayout = ({ children, activeSection, setActiveSection }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const playlist = [
        { id: 'about', label: 'About Me' },
        { id: 'info', label: 'Personal Info' },
        { id: 'resume', label: 'Resume' },
        { id: 'projects', label: 'Projects' },
        { id: 'connect', label: 'Connect With Me' },
    ];

    return (
        <div className="min-h-screen bg-[var(--bg)] flex">
            {/* Desktop Sidebar */}
            <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="hidden md:flex flex-col w-80 bg-[var(--sidebar)] p-8 shadow-xl"
            >
                <div className="mb-12">
                    <h2 className="font-heading text-3xl text-[var(--heading)] mb-2">
                        THE CONTENT
                    </h2>
                    <h3 className="font-heading text-4xl text-[var(--heading)]">
                        PLAYLIST
                    </h3>
                    <p className="text-sm text-[var(--body)] mt-2">5 tracks</p>
                </div>

                <nav className="flex-1 space-y-2">
                    {playlist.map((item, index) => (
                        <motion.button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            whileHover={{ x: 8 }}
                            className={cn(
                                "w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3",
                                activeSection === item.id
                                    ? "bg-[var(--accent)] text-white shadow-lg"
                                    : "text-[var(--body)] hover:bg-[var(--bg)]"
                            )}
                        >
                            <span className="text-sm font-medium opacity-60">
                                {String(index + 1).padStart(2, '0')}.
                            </span>
                            <span className="font-medium">{item.label}</span>
                        </motion.button>
                    ))}
                </nav>

                <button
                    onClick={toggleTheme}
                    className="mt-8 flex items-center gap-3 px-4 py-3 bg-[var(--bg)] rounded-lg hover:bg-[var(--accent-hover)] hover:text-white transition-all group"
                >
                    {theme === 'light' ? (
                        <Moon className="w-5 h-5" />
                    ) : (
                        <Sun className="w-5 h-5" />
                    )}
                    <span className="font-medium">
                        {theme === 'light' ? 'Dark' : 'Light'} Mode
                    </span>
                </button>
            </motion.aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-[var(--sidebar)] shadow-lg z-50 p-4 flex items-center justify-between">
                <h2 className="font-heading text-xl text-[var(--heading)]">Portfolio</h2>
                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg hover:bg-[var(--bg)] transition-colors"
                    >
                        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-lg hover:bg-[var(--bg)] transition-colors"
                    >
                        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSidebarOpen(false)}
                            className="md:hidden fixed inset-0 bg-black/50 z-40"
                        />
                        <motion.aside
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="md:hidden fixed right-0 top-0 bottom-0 w-80 bg-[var(--sidebar)] p-8 shadow-xl z-50 overflow-y-auto"
                        >
                            <div className="mb-12">
                                <h2 className="font-heading text-3xl text-[var(--heading)] mb-2">
                                    THE CONTENT
                                </h2>
                                <h3 className="font-heading text-4xl text-[var(--heading)]">
                                    PLAYLIST
                                </h3>
                                <p className="text-sm text-[var(--body)] mt-2">5 tracks</p>
                            </div>

                            <nav className="space-y-2">
                                {playlist.map((item, index) => (
                                    <button
                                        key={item.id}
                                        onClick={() => {
                                            setActiveSection(item.id);
                                            setSidebarOpen(false);
                                        }}
                                        className={cn(
                                            "w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3",
                                            activeSection === item.id
                                                ? "bg-[var(--accent)] text-white shadow-lg"
                                                : "text-[var(--body)] hover:bg-[var(--bg)]"
                                        )}
                                    >
                                        <span className="text-sm font-medium opacity-60">
                                            {String(index + 1).padStart(2, '0')}.
                                        </span>
                                        <span className="font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto md:pt-0 pt-16">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeSection}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
};

export default MainLayout;
