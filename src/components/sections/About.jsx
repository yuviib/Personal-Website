import React from 'react';
import { Database, BrainCircuit, Server, Activity, ArrowRight, ArrowDown } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const SkillBadge = ({ children, accent }) => (
    <span
        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors ${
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
        <section id="about" className="py-20 max-w-7xl mx-auto">
            <SectionHeading eyebrow="About" title={<>About <span className="text-signal">Me</span></>} />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-x-16 gap-y-10">
                <Reveal className="lg:col-span-2">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        I'm a Software Engineering student at Carleton University with a passion for building
                        scalable, impactful software. From full-stack web apps to AI-driven automation pipelines,
                        I love tackling complex problems with clean, efficient code.
                    </p>
                    <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                        My experience spans cloud infrastructure, machine learning, and modern web development —
                        always looking for the next challenge to push my skills further.
                    </p>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-3">
                    <div className="flex flex-col md:flex-row items-stretch gap-3">
                        {PIPELINE.map((stage, i) => (
                            <React.Fragment key={stage.stage}>
                                <div
                                    className={`flex-1 rounded-lg border p-3.5 ${
                                        stage.accent === 'signal' ? 'border-signal/20 bg-signal/[0.03]' : 'border-spark/20 bg-spark/[0.03]'
                                    }`}
                                >
                                    <div
                                        className={`flex items-center gap-1.5 mb-2.5 text-xs font-semibold uppercase tracking-wide ${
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

                    <div className="mt-6 pt-5 border-t border-border/50 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-muted-foreground mr-1">Daily tools:</span>
                        {WORKBENCH.map((item) => (
                            <SkillBadge key={item} accent="signal">{item}</SkillBadge>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default About;
