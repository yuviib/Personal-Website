import React from 'react';
import Reveal from './Reveal';

// Shared section header — a small tracked eyebrow dot-label plus a large bold
// display heading. Used by every section so the page reads as one system
// instead of each section inventing its own header treatment.
const SectionHeading = ({ eyebrow, title, accent = 'signal', className = '' }) => (
    <Reveal className={`mb-12 ${className}`}>
        <div className="flex items-center gap-2 mb-3 text-muted-foreground font-mono text-xs uppercase tracking-[0.25em]">
            <span className={`h-1.5 w-1.5 rounded-full ${accent === 'spark' ? 'bg-spark' : 'bg-signal'}`} aria-hidden="true" />
            {eyebrow}
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">{title}</h2>
    </Reveal>
);

export default SectionHeading;
