import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

const Login = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [showHint, setShowHint] = useState(false);
    const [error, setError] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Password hint: "lowercase . like my name" = "shruti"
        if (password.toLowerCase() === 'shruti') {
            onLogin();
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] flex relative">
            {/* Theme Toggle Button */}
            <motion.button
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={toggleTheme}
                className="absolute top-8 right-8 z-10 p-3 bg-[var(--card)] hover:bg-[var(--accent)] hover:text-white rounded-xl shadow-lg transition-all group"
            >
                {theme === 'light' ? (
                    <Moon className="w-5 h-5 text-[var(--body)] group-hover:text-white transition-colors" />
                ) : (
                    <Sun className="w-5 h-5 text-[var(--body)] group-hover:text-white transition-colors" />
                )}
            </motion.button>

            {/* Left Side - Avatar */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-1/2 flex items-center justify-center p-12"
            >
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative"
                >
                    <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl ring-4 ring-[var(--accent)]/20">
                        <img
                            src="/avatar.png"
                            alt="Shruti Oraon"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {/* Grain overlay effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-white/5 to-transparent pointer-events-none" />
                </motion.div>
            </motion.div>

            {/* Right Side - Login Form */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                className="w-1/2 flex items-center justify-center p-12"
            >
                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h1 className="font-heading text-6xl mb-2 text-[var(--heading)]">
                            Portfolio
                        </h1>
                        <p className="text-[var(--body)] text-lg mb-12 font-light">
                            (2023 – 2027)
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username Field */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <label className="block text-sm font-medium text-[var(--body)] mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                value="shrutifolio"
                                disabled
                                className="w-full px-4 py-3 bg-[var(--card)] text-[var(--heading)] rounded-lg border border-transparent cursor-not-allowed opacity-60"
                            />
                        </motion.div>

                        {/* Password Field */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="relative"
                        >
                            <label className="block text-sm font-medium text-[var(--body)] mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onFocus={() => setShowHint(true)}
                                onBlur={() => setTimeout(() => setShowHint(false), 200)}
                                className={cn(
                                    "w-full px-4 py-3 bg-[var(--card)] text-[var(--heading)] rounded-lg border-2 transition-all",
                                    error ? "border-red-500" : "border-transparent focus:border-[var(--accent)]",
                                    "outline-none"
                                )}
                                placeholder="Enter password"
                            />

                            {/* Password Hint */}
                            <AnimatePresence>
                                {showHint && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute -top-16 left-0 bg-[var(--accent)] text-white px-4 py-2 rounded-lg shadow-lg text-sm"
                                    >
                                        hint: lowercase . like my name
                                        <div className="absolute -bottom-1 left-6 w-2 h-2 bg-[var(--accent)] rotate-45" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Enter Button */}
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            type="submit"
                            className="group w-full bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-[var(--accent)]/30 hover:-translate-y-0.5"
                        >
                            Enter
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
