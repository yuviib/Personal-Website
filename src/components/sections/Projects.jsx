import React from 'react';
import { Card, CardContent, CardHeader } from "../ui/card";
import {
    Folder, Github, ExternalLink, ShieldCheck, Zap, CheckCircle2,
    Users, Clock, TrendingUp, Workflow, Database, Target, Eye,
} from "lucide-react";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";
import ProjectVisual from "../ProjectVisual";
import { getTechIcon } from "../../lib/techIcons";

// Tailwind's scanner needs each full class string to appear literally in the
// source — it can't resolve `border-${accent}/25` at build time — so dynamic
// accent styling is resolved through this literal lookup table instead.
const ACCENT_CLASSES = {
    signal: {
        glow: 'node-glow',
        dim: 'text-signal/70',
        text: 'text-signal',
        groupHoverTitle: 'text-foreground group-hover:text-signal',
        chip: 'border-signal/25 bg-signal/5 text-signal',
    },
    spark: {
        glow: 'node-glow-spark',
        dim: 'text-spark/70',
        text: 'text-spark',
        groupHoverTitle: 'text-foreground group-hover:text-spark',
        chip: 'border-spark/25 bg-spark/5 text-spark',
    },
};

const projects = [
    {
        title: "MCP Relay Harness",
        filename: "mcp-relay-harness.ts",
        description: "Fault-tolerant edge relay multiplexing real-time agent event streams behind a single upstream connection per feed. Restored stream resumability with a bounded 200-event replay buffer and an incremental SSE parser built in Rust/WASM that holds state across events split at arbitrary byte offsets. Closed a full authentication bypass across 7 routes behind a 144-test suite on real workerd, verifying zero silent event loss under fault injection while cutting repeat-query latency 14x with a content-addressed cache.",
        tech: ["TypeScript", "Rust", "Cloudflare Workers", "Durable Objects", "Real-Time Streaming"],
        stats: [
            { icon: ShieldCheck, label: "7 routes secured" },
            { icon: Zap, label: "14x faster" },
            { icon: CheckCircle2, label: "144 tests passing" },
        ],
        github: "https://github.com/yuviib/harness-way",
        external: "https://mcp-relay-harness-dashboard.ybains-dev.workers.dev"
    },
    {
        title: "RavenMap",
        filename: "ravenmap-advisor.py",
        description: "Deterministic agentic academic planning system automating degree planning for 250+ Carleton University students by modeling prerequisites as a Directed Acyclic Graph (DAG). Generates multi-year schedules from a stated goal, cutting planning time 95% while satisfying every prerequisite, with request latency, uptime, and throughput instrumented through Grafana dashboards.",
        tech: ["Python", "LangGraph", "FastAPI", "React", "PostgreSQL"],
        stats: [
            { icon: Users, label: "250+ students" },
            { icon: Zap, label: "95% faster planning" },
            { icon: CheckCircle2, label: "100% valid schedules" },
        ],
        github: "https://github.com/yuviib/RavenMap",
        external: "https://ravenmap.app"
    },
    {
        title: "Resonance",
        filename: "resonance-engine.py",
        description: "AI music discovery platform. Trained a SASRec Transformer recommendation model decoupled into a FastAPI microservice to eliminate Ruby GIL contention on tensor operations, reducing inference latency to under 15ms. Compressed embeddings 83% (384D → 64D) for sub-millisecond FAISS retrieval via a QR decomposition projection requiring no training dataset.",
        tech: ["PyTorch", "Python", "Ruby on Rails", "React"],
        stats: [
            { icon: Clock, label: "<15ms inference" },
            { icon: TrendingUp, label: "83% smaller embeddings" },
        ],
        github: "https://github.com/yuviib/myResonance",
        external: null
    },
    {
        title: "Aura-Grid",
        filename: "aura-grid.py",
        description: "Distributed real-time fraud detection platform delivering verdicts at sub-30ms by decoupling inference from the transaction path with event-driven Kafka. A multi-agent LangGraph swarm enforces Protobuf contracts across distributed agent services, broadcasting real-time verdicts through Redis pub/sub.",
        tech: ["Python", "Kafka", "Redis", "Protobuf", "LangGraph", "Docker"],
        stats: [
            { icon: Clock, label: "<30ms verdicts" },
            { icon: Workflow, label: "multi-agent swarm" },
        ],
        github: "https://github.com/yuviib/Aura-Mesh",
        external: null
    },
    {
        title: "Nexttern (Distributed Internship Platform)",
        filename: "nexttern-platform.java",
        description: "A comprehensive hub for students to navigate their tech careers. Automates the aggregation of 500+ fresh internship listings weekly for hundreds of concurrent users, and generates personalized, AI-driven project roadmaps to boost their resumes.",
        tech: ["Java", "Spring Boot", "React", "AWS (Lambda, DynamoDB)", "PostgreSQL RLS", "RAG", "gemini-api"],
        stats: [
            { icon: Database, label: "500+ listings/week" },
            { icon: Users, label: "100s of concurrent users" },
        ],
        github: "https://github.com/yuviib/Nexttern",
        external: "https://devpost.com/software/nexttern"
    },
    {
        title: "RoadWise (AI/ML Potholes App)",
        filename: "roadwise-cv.py",
        description: "An intelligent mobile application that monitors road conditions to keep drivers safe. Processes live footage to detect potholes with 95% accuracy and provides cities with a detailed dashboard to efficiently plan infrastructure repairs.",
        tech: ["React Native", "Python", "FastAPI", "PostgreSQL", "OpenCV", "YOLOv8"],
        stats: [
            { icon: Target, label: "95% detection accuracy" },
            { icon: Eye, label: "live footage processing" },
        ],
        github: null,
        external: null
    },
    {
        title: "NHL Goal Alert System",
        filename: "nhl-tracker.py",
        description: "An automated live-tracking application for Edmonton Oilers hockey games. Operates 24/7 in the cloud to send instant SMS alerts directly to fans' phones the moment a goal is scored.",
        tech: ["Python", "Twilio", "Railway", "REST API"],
        stats: [
            { icon: Clock, label: "24/7 uptime" },
            { icon: Zap, label: "instant SMS alerts" },
        ],
        github: "https://github.com/yuviib/NHL-Goal-Alert-System",
        external: null
    },
    {
        title: "FantasyML (NFL-Fantasy System)",
        filename: "fantasyml-engine.py",
        description: "An advanced predictive platform for fantasy football managers. Analyzes thousands of historical player statistics to forecast game performance, empowering users to make data-driven, winning roster decisions.",
        tech: ["Python", "FastAPI", "LightGBM", "Scikit-learn", "React", "Docker", "Postgres", "Redis"],
        stats: [
            { icon: Database, label: "1000s of stats analyzed" },
            { icon: TrendingUp, label: "data-driven predictions" },
        ],
        github: "https://github.com/yuviib/NFL-Fantasy-MLPred",
        external: null
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 md:px-0 max-w-6xl mx-auto">
            <Reveal className="space-y-2 mb-10">
                <p className="text-signal font-mono text-sm">{'// section.projects'}</p>
                <h2 className="font-display text-4xl font-bold text-foreground">Featured <span className="text-spark text-glow-spark">Projects</span></h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {projects.map((project, index) => {
                    const accent = index % 2 === 0 ? 'signal' : 'spark';
                    const cls = ACCENT_CLASSES[accent];
                    return (
                        <Reveal key={project.title} delay={(index % 4) * 0.06}>
                            <TiltCard className="h-full">
                            <Card className={`terminal-card group h-full flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 ${cls.glow}`}>
                                <ProjectVisual tech={project.tech} accent={accent} />

                                <CardHeader className="flex-row items-center justify-between gap-2 border-b border-border/50 pb-3">
                                    <div className={`flex items-center gap-2 ${cls.dim}`}>
                                        <Folder className="w-4 h-4" aria-hidden="true" />
                                        <span className="text-xs font-mono">{project.filename}</span>
                                    </div>
                                    <div className="flex gap-3 text-muted-foreground">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>
                                                <Github className="w-4 h-4 hover:text-foreground cursor-pointer transition-colors" />
                                            </a>
                                        )}
                                        {project.external && (
                                            <a href={project.external} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live link`}>
                                                <ExternalLink className="w-4 h-4 hover:text-foreground cursor-pointer transition-colors" />
                                            </a>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-6 flex flex-col flex-1">
                                    <h3 className={`text-xl font-bold font-display mb-3 transition-colors ${cls.groupHoverTitle}`}>
                                        {project.title}
                                    </h3>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.stats.map(({ icon: Icon, label }) => (
                                            <span
                                                key={label}
                                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-mono font-medium ${cls.chip}`}
                                            >
                                                <Icon size={12} aria-hidden="true" />
                                                {label}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed font-mono">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                                        {project.tech.map((t) => {
                                            const Icon = getTechIcon(t);
                                            return (
                                                <span key={t} className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                                                    <Icon size={13} aria-hidden="true" />
                                                    {t}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                            </TiltCard>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
};

export default Projects;
