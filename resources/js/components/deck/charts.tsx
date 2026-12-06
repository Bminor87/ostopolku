import { Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { useCountUp } from '@/hooks/use-count-up';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

export type BarRow = {
    label: ReactNode;
    /** Text shown at the end of the bar, e.g. "55 €/kk". */
    valueLabel: string;
    /** Length of the bar between 0 and 1. */
    fraction: number;
    color?: string;
    highlight?: boolean;
    note?: string;
};

/**
 * Horizontal bars that grow from zero when their reveal step is reached.
 */
export function BarChart({
    rows,
    at = 0,
    className,
}: {
    rows: BarRow[];
    at?: number;
    className?: string;
}) {
    const isVisible = useDeckStep() >= at;

    return (
        <div className={cn('flex flex-col gap-5', className)}>
            {rows.map((row, index) => (
                <div
                    key={row.valueLabel + String(index)}
                    className="grid grid-cols-[minmax(0,330px)_1fr] items-center gap-6"
                >
                    <p
                        className={cn(
                            'text-[26px] leading-tight',
                            row.highlight
                                ? 'font-semibold'
                                : 'text-muted-foreground',
                        )}
                    >
                        {row.label}
                        {row.note && (
                            <span className="block text-[19px] font-normal text-muted-foreground">
                                {row.note}
                            </span>
                        )}
                    </p>
                    <div className="flex items-center gap-4">
                        <div
                            className="h-11 rounded-l-md rounded-r-full transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{
                                width: isVisible
                                    ? `${Math.max(row.fraction, 0.02) * 78}%`
                                    : '0%',
                                transitionDelay: `${index * 110}ms`,
                                background:
                                    row.color ?? 'rgb(255 255 255 / 0.28)',
                                boxShadow: row.highlight
                                    ? `0 0 32px -4px ${row.color ?? 'white'}`
                                    : 'none',
                            }}
                        />
                        <span
                            className={cn(
                                'text-[26px] whitespace-nowrap tabular-nums transition-opacity duration-700',
                                row.highlight && 'font-semibold',
                                isVisible ? 'opacity-100' : 'opacity-0',
                            )}
                            style={{
                                transitionDelay: `${600 + index * 110}ms`,
                            }}
                        >
                            {row.valueLabel}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export type RadarAxis = { label: string; value: number };

function radarPoint(
    index: number,
    count: number,
    radius: number,
): [number, number] {
    const angle = (index / count) * Math.PI * 2 - Math.PI / 2;

    return [radius * Math.cos(angle), radius * Math.sin(angle)];
}

/**
 * A radar chart whose shape unfolds from the centre. Values run from 0 to
 * `max`; an optional second series can be revealed on a later step.
 */
export function RadarChart({
    axes,
    max = 5,
    size = 620,
    at = 0,
    target,
    targetAt,
    activeIndex,
}: {
    axes: RadarAxis[];
    max?: number;
    size?: number;
    at?: number;
    /** A second series, e.g. the level reachable with the proposed changes. */
    target?: number[];
    targetAt?: number;
    /** Axis to emphasise, if any. */
    activeIndex?: number | null;
}) {
    const step = useDeckStep();
    const isVisible = step >= at;
    const isTargetVisible =
        target !== undefined && targetAt !== undefined && step >= targetAt;
    const padding = size * 0.2;
    const radius = (size - padding * 2) / 2;
    const count = axes.length;
    const polygon = (values: number[]) =>
        values
            .map((value, index) =>
                radarPoint(index, count, (value / max) * radius).join(','),
            )
            .join(' ');

    return (
        <svg
            viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}
            style={{ width: size, height: size }}
            className="overflow-visible"
            aria-hidden
        >
            {Array.from({ length: max }, (_, ring) => (
                <polygon
                    key={ring}
                    points={polygon(Array<number>(count).fill(ring + 1))}
                    fill="none"
                    stroke="white"
                    strokeOpacity={ring === max - 1 ? 0.35 : 0.12}
                    strokeWidth={1.5}
                />
            ))}
            {axes.map((axis, index) => {
                const [x, y] = radarPoint(index, count, radius);
                const [labelX, labelY] = radarPoint(
                    index,
                    count,
                    radius + size * 0.045,
                );
                const isActive = activeIndex === index;

                return (
                    <g key={axis.label}>
                        <line
                            x1={0}
                            y1={0}
                            x2={x}
                            y2={y}
                            stroke="white"
                            strokeOpacity={0.14}
                            strokeWidth={1.5}
                        />
                        <text
                            x={labelX}
                            y={labelY}
                            textAnchor={
                                Math.abs(labelX) < radius * 0.3
                                    ? 'middle'
                                    : labelX > 0
                                      ? 'start'
                                      : 'end'
                            }
                            dominantBaseline={
                                Math.abs(labelX) >= radius * 0.3
                                    ? 'middle'
                                    : labelY < 0
                                      ? 'auto'
                                      : 'hanging'
                            }
                            fontSize={size * 0.04}
                            fontWeight={isActive ? 700 : 500}
                            fill={isActive ? 'var(--brand)' : 'currentColor'}
                            style={{ transition: 'fill 0.4s ease' }}
                        >
                            {axis.label}
                        </text>
                    </g>
                );
            })}
            {target && (
                <polygon
                    points={polygon(target)}
                    fill="var(--segment-c)"
                    fillOpacity={0.12}
                    stroke="var(--segment-c)"
                    strokeWidth={3}
                    strokeDasharray="10 8"
                    strokeLinejoin="round"
                    style={{
                        transformOrigin: 'center',
                        transformBox: 'view-box',
                        transform: isTargetVisible ? 'scale(1)' : 'scale(0)',
                        opacity: isTargetVisible ? 1 : 0,
                        transition:
                            'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
                    }}
                />
            )}
            <g
                style={{
                    transformOrigin: 'center',
                    transformBox: 'view-box',
                    transform: isVisible ? 'scale(1)' : 'scale(0)',
                    opacity: isVisible ? 1 : 0,
                    transition:
                        'transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
                }}
            >
                <polygon
                    points={polygon(axes.map((axis) => axis.value))}
                    fill="var(--brand)"
                    fillOpacity={0.28}
                    stroke="var(--brand)"
                    strokeWidth={4}
                    strokeLinejoin="round"
                />
                {axes.map((axis, index) => {
                    const [x, y] = radarPoint(
                        index,
                        count,
                        (axis.value / max) * radius,
                    );

                    return (
                        <circle
                            key={axis.label}
                            cx={x}
                            cy={y}
                            r={activeIndex === index ? 13 : 8}
                            fill="var(--brand)"
                            stroke="black"
                            strokeWidth={3}
                            style={{ transition: 'r 0.4s ease' }}
                        />
                    );
                })}
            </g>
        </svg>
    );
}

/**
 * A star rating that fills up to the given score once revealed. With the
 * same duration it fills in step with a `CountUp` of the same score.
 */
export function StarRating({
    score,
    max = 5,
    at = 0,
    size = 64,
    duration = 1400,
    color = 'var(--brand)',
}: {
    score: number;
    max?: number;
    at?: number;
    size?: number;
    duration?: number;
    color?: string;
}) {
    const shown = score * useCountUp(useDeckStep() >= at, duration);

    return (
        <div className="flex gap-2" aria-label={`${score} / ${max}`}>
            {Array.from({ length: max }, (_, index) => {
                const fill = Math.min(Math.max(shown - index, 0), 1);

                return (
                    <span
                        key={index}
                        className="relative block"
                        style={{ width: size, height: size }}
                    >
                        <Star
                            className="absolute inset-0 size-full text-white/20"
                            strokeWidth={1.5}
                        />
                        <span
                            className="absolute inset-y-0 left-0 overflow-hidden"
                            style={{ width: `${fill * 100}%` }}
                        >
                            <Star
                                className="block"
                                style={{
                                    width: size,
                                    height: size,
                                    color,
                                    fill: color,
                                }}
                                strokeWidth={1.5}
                            />
                        </span>
                    </span>
                );
            })}
        </div>
    );
}
