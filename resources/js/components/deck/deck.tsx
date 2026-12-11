import { Link } from '@inertiajs/react';
import {
    ChevronLeft,
    ChevronRight,
    FileText,
    Keyboard,
    LayoutGrid,
    Maximize,
    MonitorPlay,
    X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useEffectEvent, useState } from 'react';
import { Stage } from '@/components/deck/stage';
import { countMainSlides } from '@/components/deck/types';
import type { SlideDefinition } from '@/components/deck/types';
import { getDeckSection } from '@/data/markkinointimix/sections';
import { useDeckNavigation } from '@/hooks/use-deck-navigation';
import { cn } from '@/lib/utils';
import { esittaja, home, kasikirjoitus } from '@/routes';

const shortcuts: { keys: string; action: string }[] = [
    { keys: '→ · välilyönti · PageDown', action: 'Seuraava askel tai dia' },
    { keys: '← · PageUp', action: 'Edellinen askel tai dia' },
    { keys: 'Home · End', action: 'Ensimmäinen tai viimeinen dia' },
    { keys: 'O', action: 'Diojen yleiskuva' },
    { keys: 'N', action: 'Esittäjän näkymä uuteen ikkunaan' },
    { keys: 'F', action: 'Koko näyttö' },
    { keys: '?', action: 'Näytä tai piilota tämä ohje' },
];

function ControlButton({
    icon: Icon,
    label,
    onClick,
}: {
    icon: LucideIcon;
    label: string;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={label}
            aria-label={label}
            className="flex size-10 items-center justify-center rounded-full text-white/70 transition-all duration-200 hover:scale-110 hover:bg-brand hover:text-brand-foreground focus-visible:bg-brand focus-visible:text-brand-foreground focus-visible:outline-none"
        >
            <Icon className="size-5" />
        </button>
    );
}

function Overlay({
    title,
    onClose,
    children,
}: {
    title: string;
    onClose: () => void;
    children: ReactNode;
}) {
    return (
        <div className="absolute inset-0 z-30 animate-[fade-up_0.35s_both] overflow-y-auto bg-black/85 p-6 backdrop-blur-md sm:p-10">
            <div className="mx-auto max-w-7xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-semibold">{title}</h2>
                    <ControlButton icon={X} label="Sulje" onClick={onClose} />
                </div>
                {children}
            </div>
        </div>
    );
}

/**
 * The audience view of the presentation: a full-screen stage driven by the
 * keyboard, a clicker or the on-screen controls.
 */
export function Deck({ slides }: { slides: SlideDefinition[] }) {
    const { position, leaving, goTo, next, previous } =
        useDeckNavigation(slides);
    const [panel, setPanel] = useState<'overview' | 'help' | null>(null);
    const [controlsVisible, setControlsVisible] = useState(true);
    const [pointerActivity, setPointerActivity] = useState(1);

    const openPresenterView = () => {
        window.open(
            esittaja.url(),
            'ni360-esittaja',
            'popup,width=1280,height=820',
        );
    };

    const toggleFullscreen = () => {
        if (document.fullscreenElement) {
            void document.exitFullscreen();
        } else {
            void document.documentElement.requestFullscreen();
        }
    };

    const togglePanel = (target: 'overview' | 'help') => {
        setPanel((current) => (current === target ? null : target));
    };

    const handleKey = useEffectEvent((event: KeyboardEvent) => {
        if (event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        const actions: Record<string, () => void> = {
            ArrowRight: next,
            ArrowDown: next,
            PageDown: next,
            ' ': next,
            Enter: next,
            ArrowLeft: previous,
            ArrowUp: previous,
            PageUp: previous,
            Backspace: previous,
            Home: () => goTo({ index: 0, step: 0 }),
            End: () => goTo({ index: countMainSlides(slides) - 1, step: 0 }),
            o: () => togglePanel('overview'),
            O: () => togglePanel('overview'),
            n: openPresenterView,
            N: openPresenterView,
            f: toggleFullscreen,
            F: toggleFullscreen,
            '?': () => togglePanel('help'),
            Escape: () => setPanel(null),
        };
        const action = actions[event.key];

        if (action) {
            event.preventDefault();
            action();
        }
    });

    useEffect(() => {
        const listener = (event: KeyboardEvent) => handleKey(event);

        window.addEventListener('keydown', listener);

        return () => window.removeEventListener('keydown', listener);
    }, []);

    useEffect(() => {
        if (pointerActivity === 0) {
            return;
        }

        const timeout = window.setTimeout(
            () => setControlsVisible(false),
            2800,
        );

        return () => window.clearTimeout(timeout);
    }, [pointerActivity]);

    const showControls = () => {
        setControlsVisible(true);
        setPointerActivity((count) => count + 1);
    };

    return (
        <div
            className={cn(
                'dark fixed inset-0 overflow-hidden bg-black text-foreground',
                !controlsVisible && !panel && 'cursor-none',
            )}
            onMouseMove={showControls}
        >
            <Stage
                slides={slides}
                position={position}
                leaving={leaving}
                className="absolute inset-0"
            />

            <div
                className={cn(
                    'absolute right-4 bottom-5 z-20 flex items-center gap-1 rounded-full border border-white/15 bg-black/70 p-1.5 shadow-2xl backdrop-blur-md transition-all duration-500',
                    controlsVisible || panel
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-4 opacity-0',
                )}
            >
                <ControlButton
                    icon={ChevronLeft}
                    label="Edellinen (←)"
                    onClick={previous}
                />
                <ControlButton
                    icon={ChevronRight}
                    label="Seuraava (→)"
                    onClick={next}
                />
                <span className="mx-1 h-6 w-px bg-white/15" />
                <ControlButton
                    icon={LayoutGrid}
                    label="Diojen yleiskuva (O)"
                    onClick={() => togglePanel('overview')}
                />
                <ControlButton
                    icon={MonitorPlay}
                    label="Esittäjän näkymä (N)"
                    onClick={openPresenterView}
                />
                <ControlButton
                    icon={Maximize}
                    label="Koko näyttö (F)"
                    onClick={toggleFullscreen}
                />
                <ControlButton
                    icon={Keyboard}
                    label="Näppäinohjeet (?)"
                    onClick={() => togglePanel('help')}
                />
                <span className="mx-1 h-6 w-px bg-white/15" />
                <Link
                    href={kasikirjoitus.url()}
                    title="Käsikirjoitus"
                    className="flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-brand hover:text-brand-foreground"
                >
                    <FileText className="size-5" />
                    Käsikirjoitus
                </Link>
                <Link
                    href={home.url()}
                    title="Takaisin sivustolle"
                    aria-label="Takaisin sivustolle"
                    className="flex size-10 items-center justify-center rounded-full text-white/70 transition-all duration-200 hover:scale-110 hover:bg-white hover:text-black"
                >
                    <X className="size-5" />
                </Link>
            </div>

            {panel === 'overview' && (
                <Overlay
                    title="Diojen yleiskuva"
                    onClose={() => setPanel(null)}
                >
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                        {slides.map((slide, index) => {
                            const section = getDeckSection(slide.section);

                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    onClick={() => {
                                        goTo({ index, step: 0 });
                                        setPanel(null);
                                    }}
                                    className={cn(
                                        'flex clickable flex-col gap-2 rounded-xl border border-white/15 bg-white/5 p-4 text-left',
                                        index === position.index &&
                                            'border-brand bg-brand/15',
                                    )}
                                >
                                    <span className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
                                        <span
                                            className="size-2.5 rounded-full"
                                            style={{
                                                background: section.color,
                                            }}
                                        />
                                        <span className="text-muted-foreground tabular-nums">
                                            {index + 1}
                                        </span>
                                        <span style={{ color: section.color }}>
                                            {section.short}
                                        </span>
                                    </span>
                                    <span className="font-medium text-balance">
                                        {slide.title}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Overlay>
            )}

            {panel === 'help' && (
                <Overlay title="Näppäinohjeet" onClose={() => setPanel(null)}>
                    <dl className="grid max-w-3xl gap-3">
                        {shortcuts.map((shortcut) => (
                            <div
                                key={shortcut.keys}
                                className="flex items-center justify-between gap-6 rounded-xl border border-white/15 bg-white/5 px-5 py-3"
                            >
                                <dt className="font-mono text-brand">
                                    {shortcut.keys}
                                </dt>
                                <dd>{shortcut.action}</dd>
                            </div>
                        ))}
                    </dl>
                </Overlay>
            )}
        </div>
    );
}
