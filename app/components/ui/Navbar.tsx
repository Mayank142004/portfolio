"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/20 border-b border-white/5 transition-all duration-300">
            <div className="flex items-center gap-2">
                <Link href="/" className="text-xl font-bold tracking-tighter text-white font-mono">
                    MAYANK<span className="text-neon-blue">.DEV</span>
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                <Link href="#about" className="hover:text-neon-blue transition-colors">About</Link>
                <Link href="#skills" className="hover:text-neon-blue transition-colors">Skills</Link>
                <Link href="#projects" className="hover:text-neon-blue transition-colors">Projects</Link>
                <Link href="#experience" className="hover:text-neon-blue transition-colors">Experience</Link>
            </div>

            <div className="flex items-center gap-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-white/10 transition-colors text-white">
                    <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-white/10 transition-colors text-white">
                    <Linkedin className="w-5 h-5" />
                </a>
                <a href="#contact" className="px-5 py-2 text-sm font-bold text-black bg-neon-blue rounded-full hover:bg-neon-blue/80 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all">
                    Hire Me
                </a>
            </div>
        </nav>
    );
}
