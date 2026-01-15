"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AboutSection() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section id="about" className="min-h-screen flex items-center justify-center relative py-20 overflow-hidden">
            <div ref={ref} className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-neon-blue to-neon-purple p-[2px]">
                        <div className="bg-black/90 w-full h-full rounded-3xl flex items-center justify-center relative group">
                            <div className="absolute inset-0 bg-neon-blue/10 group-hover:bg-neon-blue/5 transition-colors" />
                            {/* Placeholder for portrait */}
                            <div className="text-center p-8">
                                <div className="text-6xl mb-4">👨‍💻</div>
                                <p className="text-gray-500 font-mono text-sm">src/assets/avatar.png</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{ y }}
                    className="space-y-8"
                >
                    <div className="space-y-2">
                        <h2 className="text-4xl md:text-6xl font-bold text-white">
                            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Me</span>
                        </h2>
                        <div className="h-1 w-20 bg-neon-blue rounded-full" />
                    </div>

                    <p className="text-xl text-gray-300 leading-relaxed">
                        I am an <span className="text-neon-blue font-semibold">AI Engineer</span> driven by the challenge of bridging the gap between research and production.
                        I specialize in building intelligent systems that can <span className="text-white italic">reason</span> and <span className="text-white italic">retrieve</span> information accurately.
                    </p>

                    <div className="space-y-4">
                        <p className="text-gray-400">
                            My journey started with a strong foundation in <span className="text-white">Data Science</span>, leading me to conquer hackathons (Smart India Hackathon Finalist 🏆) and internships where I built real-world RAG pipelines.
                        </p>
                        <p className="text-gray-400">
                            Startups love me because I don&apos;t just train models—I build the <span className="text-white">full-stack infrastructure</span> around them using Next.js, Docker, and Cloud Native tech.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
