import React from 'react';
import { ClipboardCheck, Server, BrainCircuit, Cloud, Users, CheckCircle2, Check } from 'lucide-react';
import Reveal from '../Reveal';
import TiltCard from '../TiltCard';

// Tailwind needs each class string literal in the source — see ACCENT_CLASSES
// in sections/Projects.jsx for the same constraint. No invented scores here:
// every evidence line below is adapted directly from Experience.jsx /
// Projects.jsx, with a qualitative "evidence found" marker, never a number.
const ACCENT = {
    signal: { icon: 'text-signal', badge: 'border-signal/25 bg-signal/5 text-signal', check: 'text-signal/70' },
    spark: { icon: 'text-spark', badge: 'border-spark/25 bg-spark/5 text-spark', check: 'text-spark/70' },
};

const CATEGORIES = [
    {
        category: "Systems Design & Reliability",
        icon: Server,
        accent: 'signal',
        evidence: [
            "Engineered resilient REST APIs and secure internal data pipelines scaling enterprise financial services to 99.9% availability (RBC).",
            "Closed a full authentication bypass across 7 routes behind a 144-test suite, verifying zero silent event loss under fault injection (MCP Relay Harness).",
        ],
    },
    {
        category: "AI / ML Engineering",
        icon: BrainCircuit,
        accent: 'spark',
        evidence: [
            "Implemented HITL orchestration routing sensitive LLM actions through specialized sub-agents and approval checkpoints (RBC).",
            "Built a multi-agent LangGraph swarm enforcing Protobuf contracts to deliver real-time fraud verdicts at sub-30ms (Aura-Grid).",
        ],
    },
    {
        category: "Cloud & Infrastructure",
        icon: Cloud,
        accent: 'signal',
        evidence: [
            "Recovered 80% memory headroom and compressed deployment time from 30 to 5 minutes across 10 microservices with a GitOps pipeline reconciling Ansible-provisioned nodes via ArgoCD (Nokia).",
            "Provisioned a self-hosted vLLM inference backbone on load-balanced Kubernetes serving 1,000 users, cutting GPU spend 35% (Nokia).",
        ],
    },
    {
        category: "Leadership & Mentorship",
        icon: Users,
        accent: 'spark',
        evidence: [
            "Directed a university-wide AI hackathon of 50+ participants, securing 2 industry sponsors and $1,500+ in funding (Carleton AI Society).",
            "Educated 100+ students through technical workshops on LLMs, Transformers, and Agentic Applications (Carleton AI Society).",
        ],
    },
];

// An eval-rubric-styled panel: real categories, each backed by real evidence
// pulled from Experience/Projects, with a qualitative "found" marker instead
// of an invented score. Structurally this is a divided row list inside one
// panel — distinct from the card-grid (Projects) and the alternating
// timeline (Experience) shapes used elsewhere on the page.
const CompetencyRubric = () => {
    return (
        <section id="competencies" className="py-20 px-4 md:px-0 max-w-5xl mx-auto">
            <Reveal className="space-y-2 mb-10">
                <p className="text-spark font-mono text-sm">{'// section.competencies'}</p>
                <h2 className="font-display text-4xl font-bold text-foreground">Competency <span className="text-spark text-glow-spark">Rubric</span></h2>
            </Reveal>

            <Reveal>
                <TiltCard maxTilt={2}>
                    <div className="terminal-card p-6 md:p-10">
                        <div className="flex items-center gap-2 mb-2 text-signal/70">
                            <ClipboardCheck size={14} aria-hidden="true" />
                            <span className="text-xs font-mono">rubric.json</span>
                        </div>

                        <div className="divide-y divide-border/50">
                            {CATEGORIES.map(({ category, icon: Icon, accent, evidence }) => {
                                const cls = ACCENT[accent];
                                return (
                                    <div key={category} className="py-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 md:gap-10">
                                        <div className="flex items-start gap-3">
                                            <Icon size={18} className={`${cls.icon} shrink-0 mt-0.5`} aria-hidden="true" />
                                            <div className="space-y-2">
                                                <h3 className="font-display font-semibold text-foreground leading-snug">{category}</h3>
                                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono font-medium ${cls.badge}`}>
                                                    <CheckCircle2 size={12} aria-hidden="true" />
                                                    evidence found
                                                </span>
                                            </div>
                                        </div>

                                        <ul className="space-y-2.5">
                                            {evidence.map((line) => (
                                                <li key={line} className="flex gap-2.5 text-sm text-muted-foreground font-mono leading-relaxed">
                                                    <Check size={14} className={`${cls.check} shrink-0 mt-0.5`} aria-hidden="true" />
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </TiltCard>
            </Reveal>
        </section>
    );
};

export default CompetencyRubric;
