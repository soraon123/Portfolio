import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const HeroTagline = () => {
    const finalText = "Engineering Intelligence Through Code";
    const [displayText, setDisplayText] = useState('');
    const [isDecrypting, setIsDecrypting] = useState(true);

    // Character set for encryption effect
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

    useEffect(() => {
        let iteration = 0;
        const totalIterations = 40; // Controls decrypt speed

        const interval = setInterval(() => {
            setDisplayText(
                finalText
                    .split('')
                    .map((char, index) => {
                        // Preserve spaces
                        if (char === ' ') return ' ';

                        // Calculate when this character should be revealed
                        const revealPoint = (index / finalText.length) * totalIterations;

                        if (iteration > revealPoint) {
                            return char;
                        }

                        // Show random character
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('')
            );

            iteration++;

            if (iteration > totalIterations) {
                clearInterval(interval);
                setIsDecrypting(false);
            }
        }, 50); // Character change speed

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="min-h-screen flex items-center justify-center px-8 py-20 bg-[var(--bg)]">
            <div className="max-w-5xl w-full text-center">
                {/* Encrypted/Decrypted Tagline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative"
                >
                    <h1
                        className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight relative"
                        style={{ letterSpacing: '0.02em' }}
                    >
                        {/* Encrypted text with accent color */}
                        <span className={`transition-all duration-500 ${isDecrypting ? 'text-[var(--accent)]/60' : 'text-[var(--heading)]'}`}>
                            {displayText}
                        </span>

                        {/* Subtle glow effect on final text */}
                        {!isDecrypting && (
                            <motion.span
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--accent)]/10 to-transparent blur-xl pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 0.3, 0.15] }}
                                transition={{ duration: 1.5, delay: 0.2 }}
                            />
                        )}
                    </h1>

                    {/* Expanding underline */}
                    {!isDecrypting && (
                        <motion.div
                            className="h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent mx-auto"
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: '60%', opacity: 1 }}
                            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        />
                    )}
                </motion.div>

                
            </div>
        </section>
    );
};

export default HeroTagline;
