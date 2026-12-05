import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ExternalLink } from "lucide-react";
import heroPhoto from '../../assets/hero-photo.jpg';

const SOCIAL_LINK_CLASS =
    "inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm";

const Hero = () => {
    const [text, setText] = React.useState("");
    const fullText = "Yuvraj Bains";

    React.useEffect(() => {
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < fullText.length) {
                setText(fullText.slice(0, i + 1));
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, 90);

        return () => clearInterval(typingInterval);
    }, []);

    return (
        <section id="home" className="min-h-[92vh] flex flex-col justify-center relative pt-28 pb-16 overscroll-none px-4 sm:px-6 lg:px-10">
            <div className="z-10 w-full max-w-7xl mx-auto">
                <div className="max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center gap-2 mb-7 text-muted-foreground font-mono text-xs uppercase tracking-[0.3em]"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-node-pulse" aria-hidden="true" />
                        Portfolio
                    </motion.div>

                    <div className="flex items-center gap-8 lg:gap-12">
                        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.95] break-words">
                            <span className="block whitespace-nowrap text-foreground min-h-[1.05em]">
                                {text}
                                <span className="text-signal animate-pulse" aria-hidden="true">_</span>
                            </span>
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="block text-signal"
                            >
                                Software Engineer
                            </motion.span>
                        </h1>

                        <motion.img
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            src={heroPhoto}
                            alt="Yuvraj Bains"
                            width={900}
                            height={1200}
                            loading="eager"
                            fetchpriority="high"
                            decoding="async"
                            className="hidden sm:block h-36 w-36 md:h-56 md:w-56 lg:h-72 lg:w-72 xl:h-80 xl:w-80 shrink-0 rounded-2xl object-cover shadow-lg"
                        />
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
                    >
                        Software Engineering student at Carleton University building production AI agent
                        systems and the cloud infrastructure that runs them.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-10 flex items-center gap-8 flex-wrap"
                    >
                        <a
                            href="#projects"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex items-center justify-center rounded-full bg-signal px-7 py-3 font-display font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_30px_hsl(var(--signal)/0.35)]"
                        >
                            View Projects
                        </a>

                        <div className="flex items-center gap-5">
                            <a href="https://github.com/yuviib" target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK_CLASS}>
                                <Github size={16} aria-hidden="true" />
                                GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/yuvrajbains00/" target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK_CLASS}>
                                <Linkedin size={16} aria-hidden="true" />
                                LinkedIn
                            </a>
                            <a href="https://devpost.com/yuvraajbains" target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK_CLASS}>
                                <ExternalLink size={16} aria-hidden="true" />
                                Devpost
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute bottom-10 left-4 sm:left-6 lg:left-10 flex items-center gap-3 text-muted-foreground"
            >
                <span className="h-px w-10 bg-border" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll to explore</span>
            </motion.div>
        </section>
    );
};

export default Hero;
