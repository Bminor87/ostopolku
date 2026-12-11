import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { DeckCiteList } from '@/components/deck/deck-cite';
import { SevenPRing } from '@/components/deck/seven-p-ring';
import { countMainSlides } from '@/components/deck/types';
import type { DeckPosition, SlideDefinition } from '@/components/deck/types';
import { deckSections, getDeckSection } from '@/data/markkinointimix/sections';
import { getDeckSource } from '@/data/markkinointimix/sources';
import { DeckStepContext } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

type StageProps = {
    slides: SlideDefinition[];
    position: DeckPosition;
    leaving?: (DeckPosition & { direction: 1 | -1 }) | null;
    className?: string;
};

/**
 * Scales the fixed 1920×1080 stage to fit its container, like a projector
 * would, so every slide looks the same on any screen.
 */
function useStageScale() {
    const ref = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState<number | null>(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;

            setScale(Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT));
        });

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return { ref, scale };
}

function enterAnimation(slide: SlideDefinition, direction: 1 | -1): string {
    if (slide.transition === 'zoom') {
        return 'animate-deck-zoom-in';
    }

    if (slide.transition === 'rise') {
        return 'animate-deck-rise-in';
    }

    return direction === 1 ? 'animate-deck-in-forward' : 'animate-deck-in-back';
}

function exitAnimation(entering: SlideDefinition, direction: 1 | -1): string {
    if (entering.transition === 'zoom') {
        return 'animate-deck-zoom-out';
    }

    if (entering.transition === 'rise') {
        return 'animate-deck-fade-out';
    }

    return direction === 1
        ? 'animate-deck-out-forward'
        : 'animate-deck-out-back';
}

/** How long a slide with a step map shows its bare state before revealing. */
const INTRO_DELAY = 350;

function SlideLayer({
    slide,
    step,
    isLeaving = false,
    className,
}: {
    slide: SlideDefinition;
    step: number;
    isLeaving?: boolean;
    className?: string;
}) {
    const SlideComponent = slide.component;
    const [hasSettled, setHasSettled] = useState(isLeaving);

    useEffect(() => {
        const timer = setTimeout(() => setHasSettled(true), INTRO_DELAY);

        return () => clearTimeout(timer);
    }, []);

    const { stepMap } = slide;
    const mappedStep = stepMap
        ? stepMap[Math.min(step, stepMap.length - 1)]
        : step;
    /*
     * A slide that reveals several things on arrival starts from its bare
     * state for a moment, so that their entrance animations still play.
     */
    const componentStep = stepMap && step === 0 && !hasSettled ? 0 : mappedStep;

    return (
        <div className={cn('absolute inset-0', className)}>
            <DeckStepContext value={componentStep}>
                <SlideComponent />
            </DeckStepContext>
        </div>
    );
}

/**
 * The slide counter. The spoken presentation counts its own slides, and the
 * reference list and the appendix that follow it are counted separately.
 */
export function formatSlideCounter(
    slides: SlideDefinition[],
    index: number,
): string {
    const mainCount = countMainSlides(slides);

    if (index < mainCount) {
        return `${index + 1} / ${mainCount}`;
    }

    const { section } = slides[index];
    const sectionSlides = slides.filter(
        (candidate) => candidate.backMatter && candidate.section === section,
    );

    return `${getDeckSection(section).short} ${sectionSlides.indexOf(slides[index]) + 1} / ${sectionSlides.length}`;
}

function StageChrome({
    slides,
    index,
}: {
    slides: SlideDefinition[];
    index: number;
}) {
    const slide = slides[index];
    const section = getDeckSection(slide.section);
    const sourceCount = slide.sources?.length ?? 0;
    const lastSource = slide.sources?.at(-1);
    const endsWithPeriod =
        typeof lastSource === 'string' &&
        getDeckSource(lastSource).cite.endsWith('.');
    const visibleSections = deckSections.filter((item) =>
        slides.some(
            (candidate) =>
                candidate.section === item.key && !candidate.backMatter,
        ),
    );

    return (
        <>
            <div
                className={cn(
                    'absolute top-14 right-28 left-28 flex items-center justify-between transition-opacity duration-700',
                    slide.bare && 'opacity-0',
                )}
            >
                <p
                    key={section.key}
                    className="flex animate-fade-up items-center gap-4 text-2xl font-semibold tracking-[0.2em] uppercase"
                    style={{ color: 'var(--deck-accent)' }}
                >
                    {section.number && (
                        <span className="flex size-12 items-center justify-center rounded-full bg-(--deck-accent) text-xl tracking-normal text-black">
                            {section.number}
                        </span>
                    )}
                    {section.title}
                </p>
                <SevenPRing size={84} highlights={section.highlights} />
            </div>

            <div className="absolute right-28 bottom-9 left-28 flex items-end justify-between gap-12">
                <p
                    key={slide.id}
                    className={cn(
                        'max-w-[1480px] animate-fade-up leading-snug text-muted-foreground',
                        sourceCount > 12
                            ? 'text-[15px]'
                            : sourceCount > 8
                              ? 'text-[17px]'
                              : 'text-[19px]',
                        (slide.bare || !slide.sources?.length) && 'invisible',
                    )}
                >
                    <span className="font-semibold">Lähteet: </span>
                    <DeckCiteList refs={slide.sources ?? []} />
                    {endsWithPeriod ? '' : '.'}
                </p>
                <p className="shrink-0 text-xl text-muted-foreground tabular-nums">
                    {formatSlideCounter(slides, index)}
                </p>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex h-2 gap-1">
                {visibleSections.map((item) => {
                    const sectionSlides = slides
                        .map((candidate, slideIndex) => ({
                            candidate,
                            slideIndex,
                        }))
                        .filter(
                            ({ candidate }) =>
                                candidate.section === item.key &&
                                !candidate.backMatter,
                        );
                    const first = sectionSlides[0].slideIndex;
                    const progress = Math.min(
                        Math.max((index - first + 1) / sectionSlides.length, 0),
                        1,
                    );

                    return (
                        <div
                            key={item.key}
                            className="h-full overflow-hidden bg-white/10"
                            style={{ flexGrow: sectionSlides.length }}
                        >
                            <div
                                className="h-full origin-left transition-transform duration-700 ease-out"
                                style={{
                                    background: item.color,
                                    transform: `scaleX(${progress})`,
                                }}
                            />
                        </div>
                    );
                })}
            </div>
        </>
    );
}

/**
 * The slide canvas: background, the entering and leaving slide, and the
 * persistent chrome (section, 7P ring, sources, progress).
 */
export function Stage({ slides, position, leaving, className }: StageProps) {
    const { ref, scale } = useStageScale();
    const slide = slides[position.index];
    const section = getDeckSection(slide.section);
    const leavingSlide = leaving ? slides[leaving.index] : null;

    return (
        <div
            ref={ref}
            className={cn(
                'flex items-center justify-center overflow-hidden',
                className,
            )}
        >
            <div
                className="relative shrink-0 overflow-hidden bg-[oklch(0.14_0.012_285)] text-foreground transition-[--deck-accent] duration-1000"
                style={
                    {
                        width: STAGE_WIDTH,
                        height: STAGE_HEIGHT,
                        transform: `scale(${scale ?? 1})`,
                        visibility: scale === null ? 'hidden' : 'visible',
                        '--deck-accent': section.color,
                    } as CSSProperties
                }
            >
                <div
                    aria-hidden
                    className="absolute -top-80 -left-60 size-[1100px] animate-deck-drift rounded-full opacity-40 blur-3xl [background:radial-gradient(closest-side,var(--deck-accent),transparent)]"
                />
                <div
                    aria-hidden
                    className="absolute -right-80 -bottom-96 size-[1200px] animate-deck-drift rounded-full opacity-25 blur-3xl [animation-delay:-9s] [background:radial-gradient(closest-side,var(--segment-a),transparent)]"
                />
                <div
                    aria-hidden
                    className="absolute inset-0 [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] [background-size:96px_96px] opacity-[0.07]"
                />

                {leaving && leavingSlide && (
                    <SlideLayer
                        key={`leaving-${leavingSlide.id}`}
                        slide={leavingSlide}
                        step={leaving.step}
                        isLeaving
                        className={cn(
                            'pointer-events-none',
                            exitAnimation(slide, leaving.direction),
                        )}
                    />
                )}
                <SlideLayer
                    key={slide.id}
                    slide={slide}
                    step={position.step}
                    className={
                        leaving
                            ? enterAnimation(slide, leaving.direction)
                            : undefined
                    }
                />

                <StageChrome slides={slides} index={position.index} />
            </div>
        </div>
    );
}
