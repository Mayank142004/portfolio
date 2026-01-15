"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const PROJECTS = [
    {
        title: "Legal Assistant Chatbot",
        description: "RAG pipeline processing legal PDFs using FAISS and DeepSeek-R1. Achieved 92% answer accuracy in legal query benchmarks.",
        tags: ["RAG", "DeepSeek", "FAISS", "Streamlit", "Python"],
        links: { demo: "#", github: "#" },
        gradient: "from-blue-500 to-cyan-400"
    },
    {
        title: "Semantic Book Recommender",
        description: "LLM-powered semantic search engine for 7000+ books. Uses embeddings to find books based on plot description rather than keywords.",
        tags: ["LLM", "Semantic Search", "Gradio", "Python", "NLP"],
        links: { demo: "#", github: "#" },
        gradient: "from-purple-500 to-pink-500"
    },
    {
        title: "Website Audit Tool",
        description: "Comprehensive SEO, performance, and security analyzer. Scans 50+ metrics and generates detailed PDF reports.",
        tags: ["MERN Stack", "Puppeteer", "Node.js", "React", "Docker"],
        links: { demo: "#", github: "#" },
        gradient: "from-green-400 to-emerald-600"
    },
    {
        title: "Food Ordering Platform",
        description: "Modern food delivery app with Reels-style video feed for dishes. Features full-stack auth, real-time tracking, and video streaming.",
        tags: ["Next.js", "Video Streaming", "Stripe", "Tailwind", "PostgreSQL"],
        links: { demo: "#", github: "#" },
        gradient: "from-orange-400 to-red-500"
    }
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0], index: number }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        x.set(clientX - left - width / 2);
        y.set(clientY - top - height / 2);
    }

    const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
    const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{ perspective: 1000 }}
            className="w-full h-full"
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={onMouseMove}
                onMouseLeave={() => { x.set(0); y.set(0); }}
                className="relative bg-white/5 border border-white/10 rounded-2xl p-8 group hover:border-white/20 transition-colors h-full flex flex-col justify-between backdrop-blur-sm"
            >
                {/* Glow Effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${project.gradient} rounded-2xl blur-xl -z-10`} />

                <div>
                    <div className="flex justify-between items-start mb-4 transform translate-z-10">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                            {project.title[0]}
                        </div>
                        <div className="flex gap-2">
                            <Link href={project.links.github} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
                                <Github className="w-5 h-5" />
                            </Link>
                            <Link href={project.links.demo} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
                                <ExternalLink className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors transform translate-z-20">
                        {project.title}
                    </h3>

                    <p className="text-gray-400 mb-6 leading-relaxed transform translate-z-10">
                        {project.description}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2 transform translate-z-10">
                    {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 text-xs font-medium text-white bg-white/10 rounded-full border border-white/5">
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    )
}

export default function ProjectsSection() {
    return (
        <section id="projects" className="min-h-screen py-24 relative overflow-hidden bg-black">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-neon-purple/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                        Featured <span className="text-neon-blue">Projects</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Real-world AI systems built with modern stacks. From RAG pipelines to semantic search engines.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 perspective-1000">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link href="https://github.com" className="inline-flex items-center gap-2 text-neon-blue hover:text-white transition-colors underline-offset-4 hover:underline">
                        View more on GitHub <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
