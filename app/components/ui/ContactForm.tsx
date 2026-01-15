"use client";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactForm() {
    return (
        <section id="contact" className="min-h-screen py-24 relative overflow-hidden bg-black flex flex-col items-center justify-center">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-purple/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 max-w-6xl relative z-10 w-full">
                {/* Why Hire Me Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-24">
                    {[
                        { title: "I ship real AI systems", desc: "Not just notebooks. I deploy scalable RAG & LLM apps." },
                        { title: "Production Pipelines", desc: "Experience with Docker, CI/CD, and Cloud Native stacks." },
                        { title: "Insanely Fast Learner", desc: "I adapt to new frameworks overnight." }
                    ].map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 bg-white/5 border border-white/10 rounded-2xl text-center hover:bg-white/10 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                            <p className="text-gray-400">{card.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">Let&apos;s <span className="text-neon-blue">Build</span></h2>
                    <p className="text-gray-400 text-xl">
                        Ready to ship your next AI product? I&apos;m available for internships and freelance.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="p-4 rounded-full bg-white/5 group-hover:bg-neon-blue/20 transition-colors">
                                <Mail className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-gray-400 text-sm">Email</h4>
                                <a href="mailto:contact@mayank.dev" className="text-white text-lg hover:text-neon-blue transition-colors">contact@mayank.dev</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="p-4 rounded-full bg-white/5 group-hover:bg-neon-blue/20 transition-colors">
                                <Linkedin className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-gray-400 text-sm">LinkedIn</h4>
                                <a href="#" className="text-white text-lg hover:text-neon-blue transition-colors">linkedin.com/in/mayank</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="p-4 rounded-full bg-white/5 group-hover:bg-neon-blue/20 transition-colors">
                                <Github className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-gray-400 text-sm">GitHub</h4>
                                <a href="#" className="text-white text-lg hover:text-neon-blue transition-colors">github.com/mayank</a>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-6">
                        <input type="text" placeholder="Name" className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:border-neon-blue focus:outline-none transition-colors" />
                        <input type="email" placeholder="Email" className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:border-neon-blue focus:outline-none transition-colors" />
                        <textarea placeholder="Message" rows={4} className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:border-neon-blue focus:outline-none transition-colors" />
                        <button className="w-full py-4 bg-neon-blue text-black font-bold rounded-xl hover:bg-neon-blue/80 transition-all flex items-center justify-center gap-2">
                            Send Message <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
