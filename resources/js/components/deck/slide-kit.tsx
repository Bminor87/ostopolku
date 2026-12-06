import { Check, Minus, X } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { DeckCite } from '@/components/deck/deck-cite';
import type { DeckCiteItem } from '@/components/deck/types';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

type SlideFrameProps = {
    title: ReactNode;
    /** One-line takeaway under the title. */
    lead?: ReactNode;
    children: ReactNode;
    className?: string;
};

/**
 * Standard slide layout: a title below the section kicker and a content area
 * that leaves room for the footer with the sources.
 */
export function SlideFrame({
    title,
    lead,
    children,
    className,
}: SlideFrameProps) {
    return (
        <div className="absolute inset-0 flex flex-col px-28 pt-36 pb-28">
            <h2 className="text-[64px] leading-[1.05] font-semibold tracking-tight text-balance">
                {title}
            </h2>
            {lead && (
                <p className="mt-4 max-w-[1500px] text-[30px] leading-snug text-pretty text-muted-foreground">
                    {lead}
                </p>
            )}
            <div className={cn('mt-8 min-h-0 flex-1', className)}>
                {children}
            </div>
        </div>
    );
}

const tagStyles = {
    teoria: {
        label: 'Teoria',
        className: 'border-segment-d/60 bg-segment-d/15 text-segment-d',
    },
    case: {
        label: 'NI 360',
        className: 'border-brand/60 bg-brand/15 text-brand',
    },
    arvio: {
        label: 'Oma arvio',
        className:
            'border-dashed border-segment-b/70 bg-segment-b/10 text-segment-b',
    },
    pohdinta: {
        label: 'Oma pohdinta',
        className: 'border-segment-a/60 bg-segment-a/15 text-segment-a',
    },
} as const;

export type TagKind = keyof typeof tagStyles;

/** Labels a block as theory, as the case company, or as an educated guess. */
export function Tag({
    kind,
    children,
    className,
}: {
    kind: TagKind;
    children?: ReactNode;
    className?: string;
}) {
    const style = tagStyles[kind];

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full border px-4 py-1 text-[19px] font-semibold tracking-wider uppercase',
                style.className,
                className,
            )}
        >
            {children ?? style.label}
        </span>
    );
}

/** A glass card used for grouping content on a slide. */
export function Panel({
    children,
    className,
    style,
    accent,
}: {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    /** CSS colour of the top edge. */
    accent?: string;
}) {
    return (
        <div
            style={style}
            className={cn(
                'relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.055] p-8 backdrop-blur-sm',
                className,
            )}
        >
            {accent && (
                <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ background: accent }}
                />
            )}
            {children}
        </div>
    );
}

/**
 * A number that counts up from zero once its reveal step is reached.
 */
export function CountUp({
    value,
    at = 0,
    decimals = 0,
    duration = 1400,
    prefix = '',
    suffix = '',
    className,
}: {
    value: number;
    at?: number;
    decimals?: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    className?: string;
}) {
    const step = useDeckStep();
    const isActive = step >= at;
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!isActive) {
            return;
        }

        let frame = 0;
        const startedAt = performance.now();
        const tick = (time: number) => {
            const linear = Math.min((time - startedAt) / duration, 1);

            setProgress(1 - Math.pow(1 - linear, 3));

            if (linear < 1) {
                frame = requestAnimationFrame(tick);
            }
        };

        frame = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frame);
    }, [isActive, duration]);

    const shown = isActive ? value * progress : 0;

    return (
        <span className={cn('tabular-nums', className)}>
            {prefix}
            {shown.toLocaleString('fi-FI', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
            })}
            {suffix}
        </span>
    );
}

/**
 * A screenshot in a browser-style frame with a numbered caption and its
 * source, as the citation guide requires for images.
 */
export function Shot({
    src,
    alt,
    number,
    caption,
    refs,
    address,
    fill = false,
    className,
    imageClassName,
}: {
    src: string;
    alt: string;
    number: number;
    caption: string;
    refs: DeckCiteItem | DeckCiteItem[];
    /** Short address shown in the frame's address bar. */
    address?: string;
    /** Fills the available height and crops the image from the bottom. */
    fill?: boolean;
    className?: string;
    imageClassName?: string;
}) {
    return (
        <figure
            className={cn('flex min-h-0 flex-col', fill && 'flex-1', className)}
        >
            <div
                className={cn(
                    'flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-black/60 shadow-2xl shadow-black/50',
                    fill && 'flex-1',
                )}
            >
                <div className="flex shrink-0 items-center gap-2 border-b border-white/10 bg-white/[0.06] px-4 py-2.5">
                    <span className="size-3 rounded-full bg-white/25" />
                    <span className="size-3 rounded-full bg-white/25" />
                    <span className="size-3 rounded-full bg-white/25" />
                    {address && (
                        <span className="ml-3 truncate rounded-md bg-black/40 px-3 py-0.5 text-[15px] text-muted-foreground">
                            {address}
                        </span>
                    )}
                </div>
                <img
                    src={src}
                    alt={alt}
                    className={cn(
                        'w-full object-cover object-top',
                        fill ? 'min-h-0 flex-1' : 'aspect-video',
                        imageClassName,
                    )}
                />
            </div>
            <figcaption className="mt-2.5 shrink-0 text-[19px] leading-snug text-muted-foreground">
                <span className="font-semibold text-foreground">
                    Kuva {number}.
                </span>{' '}
                {caption}
                <DeckCite refs={refs} />
            </figcaption>
        </figure>
    );
}

const markStyles = {
    plus: { icon: Check, className: 'bg-segment-c/20 text-segment-c' },
    minus: { icon: X, className: 'bg-destructive-foreground/20 text-red-400' },
    partial: { icon: Minus, className: 'bg-brand/20 text-brand' },
} as const;

export type MarkKind = keyof typeof markStyles;

/** A round status icon: works, falls short, or somewhere in between. */
export function Mark({
    kind,
    className,
}: {
    kind: MarkKind;
    className?: string;
}) {
    const { icon: Icon, className: tone } = markStyles[kind];

    return (
        <span
            className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-full',
                tone,
                className,
            )}
        >
            <Icon className="size-5" strokeWidth={3} />
        </span>
    );
}

export type MarkedItem = { kind: MarkKind; text: ReactNode };

/** A list of strengths and weaknesses, staggered in when revealed. */
export function MarkedList({
    items,
    at = 0,
    className,
    textClassName = 'text-[25px]',
}: {
    items: MarkedItem[];
    at?: number;
    className?: string;
    textClassName?: string;
}) {
    const isVisible = useDeckStep() >= at;

    return (
        <ul className={cn('flex flex-col gap-4', className)}>
            {items.map((item, index) => (
                <li
                    key={index}
                    className={cn(
                        'flex items-start gap-4 leading-snug transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        textClassName,
                        isVisible
                            ? 'translate-x-0 opacity-100'
                            : 'translate-x-8 opacity-0',
                    )}
                    style={{
                        transitionDelay: isVisible ? `${index * 110}ms` : '0ms',
                    }}
                >
                    <Mark kind={item.kind} />
                    <span className="pt-0.5">{item.text}</span>
                </li>
            ))}
        </ul>
    );
}

/** The presenter's own conclusion, set apart from sourced facts. */
export function Insight({
    children,
    label = 'Oma pohdinta',
    className,
}: {
    children: ReactNode;
    label?: string;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'flex items-start gap-6 rounded-3xl border border-segment-a/50 bg-gradient-to-r from-segment-a/20 to-transparent px-8 py-6',
                className,
            )}
        >
            <Tag kind="pohdinta" className="mt-1 shrink-0">
                {label}
            </Tag>
            <p className="text-[28px] leading-snug text-pretty">{children}</p>
        </div>
    );
}

/** A dashed line whose dashes travel from left to right. */
export function Connector({
    className,
    color = 'var(--deck-accent)',
}: {
    className?: string;
    color?: string;
}) {
    return (
        <span
            aria-hidden
            className={cn(
                'block h-[3px] min-w-8 flex-1 animate-deck-flow rounded-full',
                className,
            )}
            style={{
                backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 14px, transparent 14px 28px)`,
                backgroundSize: '28px 100%',
            }}
        />
    );
}
