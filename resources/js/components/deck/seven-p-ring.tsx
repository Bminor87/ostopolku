import type { ReactNode } from 'react';
import { sevenP } from '@/data/markkinointimix/sections';
import type { PKey } from '@/data/markkinointimix/sections';
import { cn } from '@/lib/utils';

type SevenPRingProps = {
    /** Outer size of the ring in stage pixels. */
    size: number;
    /** Competitive tools that are lit up. */
    highlights: PKey[];
    /** How many segments have been drawn; defaults to all seven. */
    drawn?: number;
    showLabels?: boolean;
    /** Thickness of the ring relative to its radius. */
    thickness?: number;
    children?: ReactNode;
    className?: string;
};

const segmentColors: Record<PKey, string> = {
    tuote: 'var(--brand)',
    hinta: 'var(--segment-c)',
    saatavuus: 'var(--segment-d)',
    viestinta: 'var(--segment-a)',
    ymparisto: 'var(--segment-b)',
    ihmiset: 'var(--brand)',
    prosessit: 'var(--segment-c)',
};

const gapDegrees = 5;
const sweepDegrees = 360 / sevenP.length;

function pointOnCircle(radius: number, degrees: number): [number, number] {
    const radians = ((degrees - 90) * Math.PI) / 180;

    return [radius * Math.cos(radians), radius * Math.sin(radians)];
}

/**
 * The 7P ring: one arc per competitive tool. It stays on screen throughout
 * the deck and lights up the tool that the current section is about.
 */
export function SevenPRing({
    size,
    highlights,
    drawn = sevenP.length,
    showLabels = false,
    thickness = 0.2,
    children,
    className,
}: SevenPRingProps) {
    const labelSpace = showLabels ? size * 0.23 : 0;
    const radius = (size - labelSpace * 2) / 2;
    const strokeWidth = radius * thickness;
    const arcRadius = radius - strokeWidth / 2;
    const viewBox = size / 2;

    return (
        <div
            className={cn('relative', className)}
            style={{ width: size, height: size }}
        >
            <svg
                viewBox={`${-viewBox} ${-viewBox} ${size} ${size}`}
                className="size-full overflow-visible"
                aria-hidden
            >
                {sevenP.map((item, index) => {
                    const start = index * sweepDegrees + gapDegrees / 2;
                    const end = (index + 1) * sweepDegrees - gapDegrees / 2;
                    const [startX, startY] = pointOnCircle(arcRadius, start);
                    const [endX, endY] = pointOnCircle(arcRadius, end);
                    const isDrawn = index < drawn;
                    const isLit = highlights.includes(item.key);
                    const [labelX, labelY] = pointOnCircle(
                        radius + size * 0.035,
                        (start + end) / 2,
                    );
                    const labelAnchor =
                        Math.abs(labelX) < radius * 0.35
                            ? 'middle'
                            : labelX > 0
                              ? 'start'
                              : 'end';
                    const labelBaseline =
                        Math.abs(labelX) >= radius * 0.35
                            ? 'middle'
                            : labelY < 0
                              ? 'auto'
                              : 'hanging';

                    return (
                        <g key={item.key}>
                            <path
                                d={`M ${startX} ${startY} A ${arcRadius} ${arcRadius} 0 0 1 ${endX} ${endY}`}
                                fill="none"
                                stroke={segmentColors[item.key]}
                                strokeWidth={strokeWidth}
                                strokeLinecap="round"
                                pathLength={1}
                                strokeDasharray={1}
                                strokeDashoffset={isDrawn ? 0 : 1}
                                style={{
                                    opacity: isLit ? 1 : 0.22,
                                    filter: isLit
                                        ? `drop-shadow(0 0 ${strokeWidth * 0.6}px ${segmentColors[item.key]})`
                                        : 'none',
                                    transition:
                                        'stroke-dashoffset 0.9s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.7s ease, filter 0.7s ease',
                                }}
                            />
                            {showLabels && (
                                <text
                                    x={labelX}
                                    y={labelY}
                                    textAnchor={labelAnchor}
                                    dominantBaseline={labelBaseline}
                                    fontSize={size * 0.042}
                                    fontWeight={600}
                                    fill="currentColor"
                                    style={{
                                        opacity: isDrawn
                                            ? isLit
                                                ? 1
                                                : 0.55
                                            : 0,
                                        transition: 'opacity 0.7s ease 0.3s',
                                    }}
                                >
                                    {item.label}
                                </text>
                            )}
                        </g>
                    );
                })}
            </svg>
            {children && (
                <div className="absolute inset-0 flex items-center justify-center">
                    {children}
                </div>
            )}
        </div>
    );
}
