import React from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Reveal from './Reveal';
import CompanyBadge from './CompanyBadge';

// "RBC (Royal Bank of Canada)" -> "rbc" · "Nokia, AI Infrastructure" -> "nokia-ai-infrastructure"
const slugify = (org) => org.split('(')[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');

// A console-style eval log instead of a left/right centerline timeline — each
// role renders as one test-run block: command header, assertions (the real
// resume bullets), tech tags. Status is derived honestly from the data (an
// open-ended "Present" period reads as RUNNING, a closed range reads as
// PASS) — never invented.
const Timeline = ({ items }) => {
    return (
        <div className="flex flex-col gap-6">
            {items.map((item, i) => {
                const accent = item.accent || 'signal';
                const accentClasses = accent === 'signal'
                    ? { text: 'text-signal', glow: 'node-glow', chip: 'border-signal/25 bg-signal/5 text-signal' }
                    : { text: 'text-spark', glow: 'node-glow-spark', chip: 'border-spark/25 bg-spark/5 text-spark' };
                const running = item.period.includes('Present');

                return (
                    <Reveal key={item.title + item.org} delay={i * 0.08} y={20}>
                        <div className={`terminal-card p-5 md:p-7 ${accentClasses.glow}`}>
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-border/50">
                                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                                    <span className={accentClasses.text} aria-hidden="true">$</span>
                                    eval run --suite={slugify(item.org)}
                                </div>
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wide ${
                                        running
                                            ? 'border-amber-400/30 bg-amber-400/5 text-amber-400'
                                            : 'border-emerald-400/30 bg-emerald-400/5 text-emerald-400'
                                    }`}
                                >
                                    {running ? <Loader2 size={11} className="animate-spin" aria-hidden="true" /> : <CheckCircle2 size={11} aria-hidden="true" />}
                                    {running ? 'running' : 'pass'}
                                </span>
                            </div>

                            <div className="flex items-start gap-4 mb-5">
                                <CompanyBadge
                                    initials={item.badge}
                                    logoSrc={item.logoSrc}
                                    logoSlug={item.logoSlug}
                                    fill={item.logoFill}
                                    accent={accent}
                                    size={48}
                                />
                                <div className="min-w-0">
                                    <h3 className="text-lg md:text-xl font-bold text-foreground font-display">{item.title}</h3>
                                    <div className={`font-semibold font-mono text-sm ${accentClasses.text}`}>{item.org}</div>
                                    <div className="text-xs text-muted-foreground font-mono mt-0.5">{item.period} · {item.location}</div>
                                </div>
                            </div>

                            <ul className="space-y-2 mb-5">
                                {item.bullets.map((bullet) => (
                                    <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-muted-foreground font-mono">
                                        <CheckCircle2 size={14} className={`mt-0.5 flex-shrink-0 ${accentClasses.text}`} aria-hidden="true" />
                                        <span>{bullet}</span>
                                    </li>
                                ))}
                            </ul>

                            {item.tech?.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                                    {item.tech.map((t) => (
                                        <span key={t} className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${accentClasses.chip}`}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </Reveal>
                );
            })}
        </div>
    );
};

export default Timeline;
