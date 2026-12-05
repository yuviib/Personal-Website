import React from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';
import Reveal from './Reveal';

const LINKS = [
    { label: 'GitHub', command: 'github', href: 'https://github.com/yuviib', icon: Github },
    { label: 'LinkedIn', command: 'linkedin', href: 'https://www.linkedin.com/in/yuvrajbains00/', icon: Linkedin },
    { label: 'Devpost', command: 'devpost', href: 'https://devpost.com/yuvraajbains', icon: ExternalLink },
];

// Real count of <section> elements rendered in App.jsx (Home, About, Experience,
// Leadership, Projects, Competencies) — update if a section is added or removed there.
const SECTIONS_RENDERED = 6;

const formatElapsed = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

// A real elapsed-time readout (time since this page mounted in the visitor's
// browser) — not a fabricated metric, just the session clock made visible.
const useSessionUptime = () => {
    const [elapsed, setElapsed] = React.useState(0);
    React.useEffect(() => {
        const start = Date.now();
        const id = setInterval(() => setElapsed(Date.now() - start), 1000);
        return () => clearInterval(id);
    }, []);
    return elapsed;
};

const Footer = () => {
    const uptime = useSessionUptime();

    return (
        <footer className="relative border-t border-border/60 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 md:py-20">
                <Reveal className="terminal-card p-6 md:p-8">
                    <div className="flex items-center gap-2 text-spark/70 mb-4">
                        <span className="h-1.5 w-1.5 rounded-full bg-spark/70" aria-hidden="true" />
                        <span className="text-xs font-mono uppercase tracking-wide">agent.shutdown()</span>
                    </div>
                    <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug max-w-2xl text-foreground">
                        <span className="text-muted-foreground font-mono text-xl md:text-2xl mr-2" aria-hidden="true">&gt;</span>
                        Always training on the next problem —
                        <span className="text-signal"> let's build</span> something worth shipping.
                    </p>
                </Reveal>

                <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-border/60 pt-6">
                    <span className="font-mono text-sm text-signal">
                        <span aria-hidden="true">&gt;_</span> yuvraj.bains
                    </span>

                    <div className="flex items-center gap-2 flex-wrap">
                        {LINKS.map(({ label, command, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-signal hover:border-signal/40"
                            >
                                <Icon size={14} aria-hidden="true" />
                                <span aria-hidden="true">$ open {command}</span>
                            </a>
                        ))}
                    </div>

                    <p className="text-muted-foreground/70 text-xs font-mono text-right">
                        &copy; {new Date().getFullYear()} Yuvraj Bains
                        <span className="block md:inline md:ml-2 text-muted-foreground/50">
                            session {formatElapsed(uptime)} · {SECTIONS_RENDERED} sections rendered
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
