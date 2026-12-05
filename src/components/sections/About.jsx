import React from 'react';
import { Database, BrainCircuit, Server, Activity, Terminal, ArrowRight, ArrowDown } from "lucide-react";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";

const SkillBadge = ({ children, accent }) => (
    <span
        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors font-mono ${
            accent === 'spark'
                ? 'border-spark/20 bg-spark/5 text-spark hover:bg-spark/10 hover:border-spark/50'
                : 'border-signal/20 bg-signal/5 text-signal hover:bg-signal/10 hover:border-signal/50'
        }`}
    >
        {children}
    </span>
);

// The stack reframed as the pipeline it actually ships through, instead of a
// flat word-cloud grouped by generic category labels.
const PIPELINE = [
    { stage: "Ingest", icon: Database, accent: 'signal', items: ["SQL", "PostgreSQL", "Redis", "Kafka", "RAG", "MCP"] },
    { stage: "Model", icon: BrainCircuit, accent: 'spark', items: ["Python", "Go", "TypeScript", "Java", "Rust", "PyTorch", "LangGraph", "vLLM"] },
    { stage: "Serve", icon: Server, accent: 'signal', items: ["Kubernetes", "Docker", "ArgoCD", "Ansible", "AWS", "Azure", "Cloudflare Workers", "CI/CD"] },
    { stage: "Observe", icon: Activity, accent: 'spark', items: ["OpenTelemetry", "Grafana", "CloudWatch", "Metrics", "Tracing", "Alerting"] },
];

const WORKBENCH = ["Git", "Linux/Unix", "Cursor", "Claude Code"];

const About = () => {
    return (
        <section id="about" className="py-20 px-4 md:px-0 max-w-6xl mx-auto">
            <Reveal className="space-y-2 mb-10">
                <p className="text-signal font-mono text-sm">{'// section.about'}</p>
                <h2 className="font-display text-4xl font-bold text-foreground">About <span className="text-signal">Me</span></h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                <Reveal className="lg:col-span-2 lg:sticky lg:top-28">
                    <TiltCard maxTilt={2}>
                        <div className="terminal-card p-6 md:p-7">
                            <div className="flex items-center gap-2 text-signal/70 mb-5">
                                <Terminal size={14} aria-hidden="true" />
                                <span className="text-xs font-mono">about.md</span>
                            </div>

                            <div className="text-muted-foreground space-y-4 font-mono text-sm leading-relaxed">
                                <p>
                                    I'm a Software Engineering student at Carleton University with a passion for building scalable, impactful software.
                                    From full-stack web apps to AI-driven automation pipelines, I love tackling complex problems with clean, efficient code.
                                </p>
                                <p>
                                    My experience spans across cloud infrastructure, machine learning, and modern web development.
                                    I'm driven by curiosity and always looking for the next challenge to push my skills further.
                                </p>
                            </div>
                        </div>
                    </TiltCard>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-3">
                    <div className="terminal-card p-6 md:p-7">
                        <div className="flex items-center gap-2 text-spark/70 mb-6">
                            <BrainCircuit size={14} aria-hidden="true" />
                            <span className="text-xs font-mono">pipeline.json</span>
                        </div>

                        <div className="flex flex-col md:flex-row items-stretch gap-3">
                            {PIPELINE.map((stage, i) => (
                                <React.Fragment key={stage.stage}>
                                    <div
                                        className={`flex-1 rounded-lg border p-3.5 ${
                                            stage.accent === 'signal' ? 'border-signal/20 bg-signal/[0.03]' : 'border-spark/20 bg-spark/[0.03]'
                                        }`}
                                    >
                                        <div
                                            className={`flex items-center gap-1.5 mb-2.5 font-mono text-xs font-semibold uppercase tracking-wide ${
                                                stage.accent === 'signal' ? 'text-signal' : 'text-spark'
                                            }`}
                                        >
                                            <stage.icon size={14} aria-hidden="true" />
                                            {stage.stage}
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {stage.items.map((item) => (
                                                <SkillBadge key={item} accent={stage.accent}>{item}</SkillBadge>
                                            ))}
                                        </div>
                                    </div>

                                    {i < PIPELINE.length - 1 && (
                                        <div className="flex md:flex-col items-center justify-center text-muted-foreground/30 py-1 md:py-0" aria-hidden="true">
                                            <ArrowDown size={16} className="md:hidden" />
                                            <ArrowRight size={16} className="hidden md:block" />
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        <div className="mt-5 pt-5 border-t border-border/50 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono text-muted-foreground mr-1">daily tools:</span>
                            {WORKBENCH.map((item) => (
                                <SkillBadge key={item} accent="signal">{item}</SkillBadge>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default About;
