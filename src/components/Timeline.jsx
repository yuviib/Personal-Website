import React from 'react';
import Reveal from './Reveal';
import CompanyBadge from './CompanyBadge';

// A left-accent-bar list instead of a bordered card per role — status is
// derived honestly from the data (an open-ended "Present" period reads as
// current, a closed range reads as complete) — never invented.
const Timeline = ({ items }) => {
    return (
        <div className="flex flex-col gap-14">
            {items.map((item, i) => {
                const accent = item.accent || 'signal';
                const accentClasses = accent === 'signal'
                    ? { text: 'text-signal', border: 'border-signal/40', chip: 'text-signal' }
                    : { text: 'text-spark', border: 'border-spark/40', chip: 'text-spark' };
                const current = item.period.includes('Present');

                return (
                    <Reveal key={item.title + item.org} delay={i * 0.08} y={20}>
                        <div className={`border-l-2 ${accentClasses.border} pl-6 md:pl-8`}>
                            <div className="flex flex-wrap items-start gap-4 mb-5">
                                <CompanyBadge
                                    initials={item.badge}
                                    logoSrc={item.logoSrc}
                                    logoSlug={item.logoSlug}
                                    fill={item.logoFill}
                                    accent={accent}
                                    size={48}
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                        <h3 className="text-xl md:text-2xl font-bold text-foreground font-display">{item.title}</h3>
                                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${current ? 'text-amber-400' : 'text-emerald-400'}`}>
                                            <span className={`h-1.5 w-1.5 rounded-full ${current ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} aria-hidden="true" />
                                            {current ? 'current' : 'complete'}
                                        </span>
                                    </div>
                                    <div className={`font-semibold text-sm mt-0.5 ${accentClasses.text}`}>{item.org}</div>
                                    <div className="text-sm text-muted-foreground mt-0.5">{item.period} · {item.location}</div>
                                </div>
                            </div>

                            <ul className="space-y-3 mb-5 max-w-3xl">
                                {item.bullets.map((bullet) => (
                                    <li key={bullet} className="text-base leading-relaxed text-muted-foreground">
                                        {bullet}
                                    </li>
                                ))}
                            </ul>

                            {item.tech?.length > 0 && (
                                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                                    {item.tech.map((t) => (
                                        <span key={t} className={`text-xs font-medium ${accentClasses.chip}`}>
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
