import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Code2, Terminal, Cpu } from "lucide-react";

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const languages = [
    { name: "C++", icon: Code2, level: 90 },
    { name: "Java", icon: Terminal, level: 70 },
    { name: "Python", icon: Cpu, level: 85 },
  ];

  return (
    <section
      id="resume"
      className="min-h-screen px-6 md:px-12 py-24 bg-[var(--section-bg)]"
    >
      <div ref={ref} className="max-w-4xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-5xl md:text-6xl text-[var(--heading)] mb-3">
            TRACK 03.
          </h2>

          <h3 className="font-heading text-3xl md:text-4xl text-[var(--heading)]">
            RESUME
          </h3>

          <div className="w-20 h-[2px] bg-[var(--accent)] mt-6 mx-auto" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--body)] 
                     leading-relaxed text-center max-w-3xl mx-auto mb-20"
        >
          I am a B.Tech Computer Science undergraduate with a Minor in Data Science 
          and an Open Minor in DevOps. Experienced in building AI-powered 
          applications, working with LLMs, implementing RAG systems, and 
          developing full-stack web solutions.
        </motion.p>

        {/* Programming Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mb-20 max-w-3xl mx-auto"
        >
          <h4 className="text-2xl font-heading text-[var(--heading)] mb-8 text-center">
            Programming Languages
          </h4>

          {languages.map((lang, index) => {
            const Icon = lang.icon;
            return (
              <div key={index} className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[var(--accent)]" />
                    <span className="text-[var(--heading)] font-medium">
                      {lang.name}
                    </span>
                  </div>
                  <span className="text-sm text-[var(--body)]">
                    {lang.level}%
                  </span>
                </div>

                {/* Track Bar */}
                <div className="w-full h-[4px] bg-[var(--card)] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${lang.level}%` } : {}}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                    className="h-full bg-[var(--accent)] rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Currently Exploring */}
<motion.div
  initial={{ opacity: 0 }}
  animate={isInView ? { opacity: 1 } : {}}
  transition={{ delay: 0.9 }}
  className="mb-20 max-w-3xl mx-auto text-center"
>
  <h4 className="text-xl font-heading text-[var(--heading)] mb-4">
    Currently Exploring
  </h4>

  <p className="text-[var(--body)]">
    Advanced LLM architectures, scalable backend systems, 
    and DevOps deployment practices.
  </p>
</motion.div>


        {/* Download Button */}
        <div className="text-center">
          <motion.a
            href="/CV.pdf"
            download
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1 }}
            whileHover={{ scale: 1.07, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-[var(--accent)] 
                       text-white font-medium py-4 px-10 rounded-2xl 
                       shadow-lg hover:shadow-xl transition-all"
          >
            <Download className="w-5 h-5" />
            Download CV
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default Resume;
