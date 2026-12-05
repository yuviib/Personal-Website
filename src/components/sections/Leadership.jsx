import React from 'react';
import { Users, Handshake, DollarSign } from 'lucide-react';
import Reveal from '../Reveal';
import TiltCard from '../TiltCard';
import CompanyBadge from '../CompanyBadge';

const ROLE = {
    title: "Vice President of Academics",
    badge: "CAI",
    logoSrc: "/logos/cais-icon.png",
    logoFill: true,
    org: "Carleton AI Society",
    location: "Ottawa, ON",
    period: "Oct 2025 - Apr 2026",
    notes: [
        "Educated 100+ students by designing and delivering technical workshops on Deep Learning, LLMs, CNNs, Agentic Applications, Transformers, and Computer Vision.",
        "Directed a university-wide AI hackathon of 50+ participants, securing 2 industry sponsors and $1,500+ in funding while coordinating mentorship from PhD candidates and industry engineers.",
    ],
};

// Pulled directly from ROLE.notes above — not a separate claim, just the
// same real numbers surfaced as a scannable strip instead of buried in prose.
const RESULTS = [
    { icon: Users, value: "100+", label: "students educated" },
    { icon: Users, value: "50+", label: "hackathon participants" },
    { icon: Handshake, value: "2", label: "industry sponsors" },
    { icon: DollarSign, value: "$1,500+", label: "funding secured" },
];

// A wide, asymmetric "field report" instead of the grid-card shape used by
// Experience and Projects — one offset portrait, a running headline, and a
// results strip, so the section reads as a different structure, not just a
// different color.
const Leadership = () => {
    return (
        <section id="leadership" className="py-20 px-4 md:px-0 max-w-6xl mx-auto">
            <Reveal className="space-y-2 mb-10">
                <p className="text-signal font-mono text-sm">{'// section.leadership'}</p>
                <h2 className="font-display text-4xl font-bold text-foreground">Leadership</h2>
            </Reveal>

            <Reveal>
                <div className="terminal-card node-glow-spark overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-12">
                        <TiltCard className="md:col-span-4" maxTilt={3}>
                            <div className="relative h-56 md:h-full min-h-[280px]">
                                <img
                                    src="/leadership-photo.jpg"
                                    alt="Yuvraj presenting at a Carleton AI Society workshop"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-background via-background/20 to-transparent md:from-transparent md:via-transparent md:to-background/30" />
                                <div className="absolute bottom-4 left-4 md:hidden">
                                    <CompanyBadge initials={ROLE.badge} logoSrc={ROLE.logoSrc} fill={ROLE.logoFill} accent="spark" size={44} />
                                </div>
                            </div>
                        </TiltCard>

                        <div className="md:col-span-8 p-6 md:p-10 flex flex-col">
                            <div className="hidden md:flex items-center gap-3 mb-5">
                                <CompanyBadge initials={ROLE.badge} logoSrc={ROLE.logoSrc} fill={ROLE.logoFill} accent="spark" size={40} />
                                <div>
                                    <div className="text-spark font-semibold font-mono text-sm">{ROLE.org}</div>
                                    <div className="text-xs text-muted-foreground font-mono">{ROLE.location} · {ROLE.period}</div>
                                </div>
                            </div>

                            <h3 className="text-2xl md:text-3xl font-bold text-foreground font-display mb-6 leading-snug">
                                {ROLE.title}
                            </h3>

                            <div className="space-y-4 mb-8">
                                {ROLE.notes.map((note, i) => (
                                    <div key={note} className="flex gap-4">
                                        <span className="shrink-0 font-mono text-xs text-spark/60 pt-0.5" aria-hidden="true">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <p className="text-muted-foreground text-sm leading-relaxed font-mono">{note}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto grid grid-cols-2 sm:grid-cols-4 divide-x divide-border/50 border-t border-border/50 pt-5">
                                {RESULTS.map(({ icon: Icon, value, label }) => (
                                    <div key={label} className="flex flex-col items-center gap-1 px-2 text-center first:pl-0">
                                        <Icon size={14} className="text-spark/70 mb-0.5" aria-hidden="true" />
                                        <span className="font-display text-lg md:text-xl font-bold text-foreground">{value}</span>
                                        <span className="text-[10px] md:text-xs font-mono text-muted-foreground uppercase tracking-wide leading-tight">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
};

export default Leadership;
