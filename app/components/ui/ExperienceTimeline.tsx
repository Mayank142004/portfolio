"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EXPERIENCES = [
    {
        title: "Software Development Intern",
        company: "Success Ladder Technologies",
        period: "2025 - Present",
        description: "Built full-stack AI applications, optimized database queries reducing load time by 40%, and deployed RAG pipelines for internal tools."
    },
    {
        title: "Smart India Hackathon Finalist",
        company: "Government of India",
        period: "2023",
        description: "Developed a centralized civic grievance portal using MERN stack and blockchain for transparency. Selected among top 1% teams nationwide."
    },
    {
        title: "B.Tech AI & Data Science",
        company: "University of Technology",
        period: "2022 - 2026",
        description: "CGPA 8.78. Focused on Deep Learning, NLP, and Distributed Systems. Lead the college technical society."
    }
];

export default function ExperienceTimeline() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section ref={targetRef} id="experience" className="relative h-[300vh] bg-black">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden border-t border-white/5">
                <motion.div style={{ x }} className="flex gap-12 px-12 md:px-24">
                    <div className="flex-shrink-0 w-[80vw] md:w-[40vw] flex flex-col justify-center">
                        <h2 className="text-6xl md:text-8xl font-bold text-white leading-tight mb-6">
                            My <br /> <span className="text-neon-purple">Journey</span>
                        </h2>
                        <p className="text-gray-400 text-xl">From hacking at midnight to deploying production code.</p>
                    </div>
                    {EXPERIENCES.map((exp, i) => (
                        <div key={i} className="flex-shrink-0 w-[85vw] md:w-[45vw] p-8 md:p-12 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md relative overflow-hidden group hover:border-white/20 transition-colors">
                            {/* Decoration */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/5 rounded-full blur-3xl group-hover:bg-neon-blue/10 transition-all pointer-events-none" />

                            <h3 className="text-2xl md:text-4xl font-bold text-white mb-2">{exp.title}</h3>
                            <p className="text-neon-blue font-mono mb-6 text-lg">{exp.company} | {exp.period}</p>
                            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                    {/* Padding div to allow full scroll */}
                    <div className="flex-shrink-0 w-[20vw]" />
                </motion.div>
            </div>
        </section>
    );
}
