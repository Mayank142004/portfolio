"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

export default function HeroOverlay() {
    return (
        <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pointer-events-none">
            {/* Pointer events auto on interactive elements */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="max-w-4xl space-y-6 pointer-events-auto"
            >
                <h2 className="text-sm md:text-base font-medium tracking-[0.2em] text-neon-blue uppercase glow-text">
                    AI Engineer & Full-Stack Builder
                </h2>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
                    Mayank Daryani
                </h1>
                <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    Building AI systems that <span className="text-white font-semibold">think</span>,{" "}
                    <span className="text-white font-semibold">retrieve</span>, and{" "}
                    <span className="text-white font-semibold">reason</span>.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
                    <Link
                        href="#projects"
                        className="group relative px-8 py-3 bg-white text-black font-bold rounded-full overflow-hidden hover:bg-neon-blue hover:text-white transition-all duration-300 flex items-center gap-2"
                    >
                        View Projects
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <a
                        href="/resume.pdf"
                        className="px-8 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-full hover:bg-white/10 hover:border-white/30 transition-all flex items-center gap-2 backdrop-blur-md"
                    >
                        Download Resume
                        <Download className="w-4 h-4" />
                    </a>
                </div>
            </motion.div>
        </section>
    );
}
