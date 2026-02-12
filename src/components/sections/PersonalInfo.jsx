import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, GraduationCap, Code, Award } from 'lucide-react';

const PersonalInfo = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const infoCards = [
        { icon: Code, label: 'Name', value: 'Shruti Oraon' },
        { icon: GraduationCap, label: 'Role', value: 'CSE Undergraduate' },
        { icon: Code, label: 'Academic Track', value: 'Data Science Minor | Open Minor in Devops' },
        { icon: Award, label: 'CGPA', value: '8.25' },
        { icon: MapPin, label: 'Location', value: 'India' },
    ];

    return (
        <section id="info" className="min-h-screen flex items-center px-6 md:px-12 py-20 bg-[var(--bg)]">
            <div ref={ref} className="max-w-7xl w-full mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-5xl md:text-6xl mb-4 text-[var(--heading)]">
                        TRACK 02.
                    </h2>
                    <h3 className="font-heading text-3xl md:text-4xl mb-6 text-[var(--heading)]">
                        PERSONAL INFORMATION
                    </h3>
                    <div className="w-24 h-1 bg-[var(--accent)] mb-12" />

                    <div className="grid md:grid-cols-2 gap-8 items-stretch">
                        {/* Left - Photo - Full Height with Small Gap */}
                        {/* Left - Photo - Controlled Size */}
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={isInView ? { opacity: 1, scale: 1 } : {}}
  transition={{ duration: 0.6, delay: 0.2 }}
  className="flex justify-center items-center"
>
  <div className="relative w-full max-w-md">
    
    {/* Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-purple-500/30 rounded-3xl blur-2xl opacity-20" />

    {/* Image */}
    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[var(--accent)]/10 group">
      <img
        src="/avatar1.png"
        alt="Shruti Oraon"
        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)]/20 via-transparent to-transparent opacity-60" />
    </div>

  </div>
</motion.div>


                        {/* Right - Info Cards */}
                        <div className="space-y-4 flex flex-col justify-center">
                            {infoCards.map((card, index) => {
                                const Icon = card.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                                        className="bg-[var(--card)] p-6 rounded-xl hover:shadow-lg transition-all hover:scale-[1.02]"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-[var(--accent)]/10 rounded-lg">
                                                <Icon className="w-6 h-6 text-[var(--accent)]" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-[var(--body)] mb-1">{card.label}</p>
                                                <p className="text-lg font-medium text-[var(--heading)]">{card.value}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PersonalInfo;
