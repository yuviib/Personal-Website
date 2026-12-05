import React from 'react';
import { Folder } from 'lucide-react';
import { getTechIcon } from '../lib/techIcons';

// Deterministic per-card layout (no Math.random — same project always renders the
// same way, and nothing shifts between server/initial render and hydration).
const LAYOUTS = [
    [{ x: 18, y: 28 }, { x: 50, y: 70 }, { x: 82, y: 28 }],
    [{ x: 20, y: 68 }, { x: 50, y: 26 }, { x: 80, y: 68 }],
];

// A compact "system diagram" built from the project's own tech stack instead of
// generic decoration — a stand-in for a real screenshot. When a project supplies
// an `image`, that renders in this same slot instead.
const ProjectVisual = ({ tech, accent, image, title }) => {
    if (image) {
        return (
            <div className="relative h-48 overflow-hidden border-b border-border/50 bg-surface-2">
                <img
                    src={image}
                    alt={`${title} screenshot`}
                    width={1000}
                    height={474}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                />
            </div>
        );
    }

    const nodes = tech.slice(0, 3);
    const layout = LAYOUTS[nodes.length % 2];
    const accentVar = accent === 'spark' ? '--spark' : '--signal';

    return (
        <div
            className="relative h-28 overflow-hidden border-b border-border/50"
            style={{
                background: `linear-gradient(160deg, hsl(var(--surface-3)) 0%, hsl(var(--surface-2)) 100%)`,
            }}
            aria-hidden="true"
        >
            <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage: `linear-gradient(hsl(${accentVar}) 1px, transparent 1px), linear-gradient(90deg, hsl(${accentVar}) 1px, transparent 1px)`,
                    backgroundSize: '18px 18px',
                }}
            />

            <Folder className="absolute -right-3 -bottom-4 w-24 h-24 text-foreground/[0.04]" strokeWidth={1} />

            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                {layout.slice(1).map((node, i) => (
                    <line
                        key={i}
                        x1={`${layout[0].x}%`}
                        y1={`${layout[0].y}%`}
                        x2={`${node.x}%`}
                        y2={`${node.y}%`}
                        stroke={`hsl(${accentVar} / 0.3)`}
                        strokeWidth="1"
                    />
                ))}
            </svg>

            {nodes.map((t, i) => {
                const Icon = getTechIcon(t);
                const pos = layout[i];
                return (
                    <div
                        key={t}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-lg border bg-card/80 backdrop-blur-sm"
                        style={{ left: `${pos.x}%`, top: `${pos.y}%`, borderColor: `hsl(${accentVar} / 0.35)` }}
                    >
                        <Icon size={16} style={{ color: `hsl(${accentVar})` }} />
                    </div>
                );
            })}
        </div>
    );
};

export default ProjectVisual;
