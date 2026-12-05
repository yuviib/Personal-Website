import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "../ui/button";
import { Github, Linkedin, ExternalLink, ChevronDown } from "lucide-react";

// All three social buttons share one state machine: dark by default,
// solid signal-blue fill on hover with dark text so it stays readable
// instead of blue-on-blue.
const SOCIAL_BTN_CLASS =
    "gap-2 border-border bg-background text-foreground hover:bg-signal hover:text-primary-foreground hover:border-signal font-mono transition-colors w-full justify-center";

const FIELD_LABEL_CLASS = "block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/60 mb-1.5";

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
        <section id="home" className="min-h-[90vh] flex flex-col justify-center relative pt-28 pb-16 overscroll-none px-4 sm:px-6 lg:px-10">
            {/* Telemetry chrome — decorative HUD, scoped to the hero so it scrolls away with it */}
            <div className="absolute top-6 left-4 text-[10px] text-signal/30 space-y-1 pointer-events-none uppercase tracking-widest hidden lg:block" aria-hidden="true">
                <div>[ NETWORK_DEPTH: 5 LAYERS ]</div>
                <div>[ ACTIVATION: GELU ]</div>
                <div>[ FORWARD_PASS: RUNNING ]</div>
            </div>
            <div className="absolute bottom-6 right-4 text-[10px] text-spark/30 space-y-1 pointer-events-none uppercase tracking-widest text-right hidden lg:block" aria-hidden="true">
                <div>GRAD_FLOW: STABLE</div>
                <div>DEVICE: CLIENT_GPU</div>
            </div>

            <div className="z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-12 items-end">
                {/* Left: the big typographic statement — no card, no border, just type on the live network */}
                <div className="lg:col-span-8 text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 mb-6 text-signal font-mono text-xs md:text-sm"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-node-pulse" aria-hidden="true" />
                        <span>~/portfolio $ whoami</span>
                    </motion.div>

                    <h1 className="font-display text-7xl sm:text-8xl lg:text-[8.5rem] xl:text-[9.5rem] font-bold tracking-tight text-foreground leading-[0.95] min-h-[1.1em] break-words">
                        {text}
                        <span className="text-signal animate-pulse" aria-hidden="true">_</span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-6 max-w-xl text-base md:text-xl text-muted-foreground leading-relaxed"
                    >
                        I specialize in <span className="text-foreground">AI Agentic Systems</span> & <span className="text-spark">Machine Learning</span>
                    </motion.p>
                </div>

                {/* Right: a compact data panel — status, role, links — distinct from the
                    headline instead of stacked centered underneath it */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-4 lg:border-l lg:border-border/60 lg:pl-8 space-y-6"
                >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] md:text-xs uppercase tracking-[0.15em] text-emerald-400/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-node-pulse" aria-hidden="true" />
                        status: online
                    </div>

                    <div>
                        <span className={FIELD_LABEL_CLASS}>role</span>
                        <p className="font-mono text-sm md:text-base text-muted-foreground">
                            Software Engineering @ <span className="text-signal">Carleton University</span>
                        </p>
                    </div>

                    <div>
                        <span className={FIELD_LABEL_CLASS}>specialization</span>
                        <p className="font-mono text-sm md:text-base text-muted-foreground">
                            AI Agentic Systems, Machine Learning
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2 pt-2">
                        <Button variant="outline" className={SOCIAL_BTN_CLASS} asChild>
                            <a href="https://github.com/yuviib" target="_blank" rel="noopener noreferrer">
                                <Github size={16} />
                                GitHub
                            </a>
                        </Button>
                        <Button variant="outline" className={SOCIAL_BTN_CLASS} asChild>
                            <a href="https://www.linkedin.com/in/yuvrajbains00/" target="_blank" rel="noopener noreferrer">
                                <Linkedin size={16} />
                                LinkedIn
                            </a>
                        </Button>
                        <Button variant="outline" className={SOCIAL_BTN_CLASS} asChild>
                            <a href="https://devpost.com/yuvraajbains" target="_blank" rel="noopener noreferrer">
                                <ExternalLink size={16} />
                                Devpost
                            </a>
                        </Button>
                    </div>
                </motion.div>
            </div>

            <motion.button
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-signal transition-colors"
                aria-label="Scroll to about section"
            >
                <ChevronDown size={22} className="animate-bounce" />
            </motion.button>
        </section>
    );
};

export default Hero;
