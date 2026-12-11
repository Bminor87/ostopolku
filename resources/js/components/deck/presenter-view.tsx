import { ChevronLeft, ChevronRight, RotateCcw, TimerReset } from 'lucide-react';
import { useEffect, useEffectEvent, useState } from 'react';
import { formatSlideCounter, Stage } from '@/components/deck/stage';
import { countMainSlides } from '@/components/deck/types';
import type { SlideDefinition, SlideScript } from '@/components/deck/types';
import { getDeckSection } from '@/data/markkinointimix/sections';
import { useDeckNavigation } from '@/hooks/use-deck-navigation';
import { cn } from '@/lib/utils';

type PresenterViewProps = {
    slides: SlideDefinition[];
    scripts: Record<string, SlideScript>;
    /** Target length of the talk in minutes, shown next to the timer. */
    targetMinutes: number;
};

function formatDuration(milliseconds: number): string {
    const totalSeconds = Math.max(Math.floor(milliseconds / 1000), 0);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * The presenter's own window: the live slide, the next slide, the script for
 * the current step and a timer. It drives the audience window and follows it.
 */
export function PresenterView({
    slides,
    scripts,
    targetMinutes,
}: PresenterViewProps) {
    const { position, goTo, next, previous } = useDeckNavigation(slides);
    const [startedAt, setStartedAt] = useState<number | null>(null);
    const [now, setNow] = useState<number | null>(null);

    const slide = slides[position.index];
    const section = getDeckSection(slide.section);
    const script = scripts[slide.id];
    const nextSlide = slides[position.index + 1];
    const elapsed = startedAt !== null && now !== null ? now - startedAt : 0;

    const advance = () => {
        setStartedAt((current) => current ?? Date.now());
        next();
    };

    const handleKey = useEffectEvent((event: KeyboardEvent) => {
        if (event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        const actions: Record<string, () => void> = {
            ArrowRight: advance,
            ArrowDown: advance,
            PageDown: advance,
            ' ': advance,
            Enter: advance,
            ArrowLeft: previous,
            ArrowUp: previous,
            PageUp: previous,
            Backspace: previous,
            Home: () => goTo({ index: 0, step: 0 }),
            End: () => goTo({ index: countMainSlides(slides) - 1, step: 0 }),
        };
        const action = actions[event.key];

        if (action) {
            event.preventDefault();
            action();
        }
    });

    useEffect(() => {
        const listener = (event: KeyboardEvent) => handleKey(event);
        const interval = window.setInterval(() => setNow(Date.now()), 500);

        window.addEventListener('keydown', listener);

        return () => {
            window.removeEventListener('keydown', listener);
            window.clearInterval(interval);
        };
    }, []);

    return (
        <div className="dark flex min-h-screen flex-col gap-4 bg-[oklch(0.16_0.01_285)] p-4 text-foreground lg:h-screen lg:overflow-hidden">
            <header className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                <p className="text-sm font-semibold tracking-widest text-brand uppercase">
                    Esittäjän näkymä
                </p>
                <p className="text-sm text-muted-foreground">
                    Dia{' '}
                    <span className="font-semibold text-foreground tabular-nums">
                        {formatSlideCounter(slides, position.index)}
                    </span>
                    {slide.steps > 0 && (
                        <>
                            {' '}
                            · askel{' '}
                            <span className="font-semibold text-foreground tabular-nums">
                                {position.step} / {slide.steps}
                            </span>
                        </>
                    )}
                </p>
                <div className="ml-auto flex items-center gap-3">
                    <p
                        className={cn(
                            'font-mono text-3xl font-semibold tabular-nums',
                            elapsed > targetMinutes * 60_000 &&
                                'text-destructive-foreground',
                        )}
                    >
                        {formatDuration(elapsed)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        / {targetMinutes} min
                    </p>
                    <button
                        type="button"
                        onClick={() =>
                            setStartedAt(startedAt === null ? Date.now() : null)
                        }
                        className="flex clickable items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm"
                    >
                        {startedAt === null ? (
                            <>
                                <TimerReset className="size-4" /> Käynnistä
                                kello
                            </>
                        ) : (
                            <>
                                <RotateCcw className="size-4" /> Nollaa
                            </>
                        )}
                    </button>
                    {now !== null && (
                        <p className="font-mono text-lg text-muted-foreground tabular-nums">
                            {new Date(now).toLocaleTimeString('fi-FI', {
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </p>
                    )}
                </div>
            </header>

            <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="flex min-h-0 flex-col gap-4">
                    <Stage
                        slides={slides}
                        position={position}
                        className="pointer-events-none aspect-video w-full rounded-2xl border border-white/10"
                    />
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={previous}
                            className="flex clickable items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3"
                        >
                            <ChevronLeft className="size-5" /> Edellinen
                        </button>
                        <button
                            type="button"
                            onClick={advance}
                            className="flex flex-1 clickable items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-semibold text-brand-foreground"
                        >
                            Seuraava <ChevronRight className="size-5" />
                        </button>
                    </div>
                    {nextSlide && (
                        <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                                Seuraava dia
                            </p>
                            <p className="mt-1 text-lg font-medium">
                                {position.index + 2}. {nextSlide.title}
                            </p>
                        </div>
                    )}
                </div>

                <div
                    key={slide.id}
                    className="min-h-0 animate-[fade-up_0.4s_both] overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                    <p
                        className="text-xs font-semibold tracking-widest uppercase"
                        style={{ color: section.color }}
                    >
                        {section.number ? `${section.number} · ` : ''}
                        {section.title}
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold">
                        {slide.title}
                    </h1>
                    <div className="mt-5 flex flex-col gap-4">
                        {script?.blocks.map((block, index) => (
                            <p
                                key={`${slide.id}-${index}`}
                                className={cn(
                                    'rounded-xl border-l-4 px-4 py-3 text-xl leading-relaxed transition-all duration-500',
                                    block.step === position.step
                                        ? 'border-brand bg-brand/10 text-foreground'
                                        : block.step < position.step
                                          ? 'border-transparent text-muted-foreground/60'
                                          : 'border-white/15 text-muted-foreground',
                                )}
                            >
                                {block.step > 0 && (
                                    <span className="mr-2 rounded-md bg-white/10 px-2 py-0.5 align-middle text-xs font-semibold tracking-wider text-brand uppercase">
                                        Klikkaa {block.step}
                                    </span>
                                )}
                                {block.text}
                            </p>
                        ))}
                        {!script && (
                            <p className="text-muted-foreground">
                                Tälle dialle ei ole käsikirjoitusta.
                            </p>
                        )}
                        {script?.guesses?.map((guess) => (
                            <p
                                key={guess}
                                className="rounded-xl border border-dashed border-segment-b/60 px-4 py-3 text-base text-muted-foreground"
                            >
                                <span className="font-semibold text-segment-b">
                                    Oma arvio:{' '}
                                </span>
                                {guess}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
