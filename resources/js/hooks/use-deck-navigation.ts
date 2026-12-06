import { useEffect, useEffectEvent, useRef, useState } from 'react';
import type { DeckPosition, SlideDefinition } from '@/components/deck/types';

type LeavingSlide = DeckPosition & { direction: 1 | -1 };

type DeckMessage = { type: 'hello' } | ({ type: 'state' } & DeckPosition);

const channelName = 'ni360-markkinointimix';
const exitDuration = 750;

function clampPosition(
    slides: SlideDefinition[],
    target: DeckPosition,
): DeckPosition {
    const index = Math.min(Math.max(target.index, 0), slides.length - 1);
    const step = Math.min(Math.max(target.step, 0), slides[index].steps);

    return { index, step };
}

function readHash(): number | null {
    const slideNumber = Number.parseInt(window.location.hash.slice(1), 10);

    return Number.isFinite(slideNumber) ? slideNumber - 1 : null;
}

/**
 * Keeps track of the current slide and reveal step, mirrors it in the URL
 * hash and synchronises it with other windows showing the same deck (the
 * presenter view), so either window can drive the presentation.
 */
export function useDeckNavigation(slides: SlideDefinition[]) {
    const [position, setPosition] = useState<DeckPosition>({
        index: 0,
        step: 0,
    });
    const [leaving, setLeaving] = useState<LeavingSlide | null>(null);
    const positionRef = useRef(position);
    const channelRef = useRef<BroadcastChannel | null>(null);

    const goTo = (target: DeckPosition, broadcast = true) => {
        const current = positionRef.current;
        const next = clampPosition(slides, target);

        if (next.index === current.index && next.step === current.step) {
            return;
        }

        if (next.index !== current.index) {
            setLeaving({
                ...current,
                direction: next.index > current.index ? 1 : -1,
            });
        }

        positionRef.current = next;
        setPosition(next);
        window.history.replaceState(
            window.history.state,
            '',
            `#${next.index + 1}`,
        );

        if (broadcast) {
            channelRef.current?.postMessage({
                type: 'state',
                ...next,
            } satisfies DeckMessage);
        }
    };

    const next = () => {
        const { index, step } = positionRef.current;

        goTo(
            step < slides[index].steps
                ? { index, step: step + 1 }
                : { index: index + 1, step: 0 },
        );
    };

    const previous = () => {
        const { index, step } = positionRef.current;

        if (step > 0) {
            goTo({ index, step: step - 1 });
        } else if (index > 0) {
            goTo({ index: index - 1, step: slides[index - 1].steps });
        }
    };

    const applyHash = useEffectEvent(() => {
        const index = readHash();

        if (index !== null) {
            goTo({ index, step: 0 });
        }
    });

    const handleMessage = useEffectEvent((message: DeckMessage) => {
        if (message.type === 'hello') {
            channelRef.current?.postMessage({
                type: 'state',
                ...positionRef.current,
            } satisfies DeckMessage);
        } else {
            goTo({ index: message.index, step: message.step }, false);
        }
    });

    useEffect(() => {
        const channel = new BroadcastChannel(channelName);

        channelRef.current = channel;
        channel.addEventListener(
            'message',
            (event: MessageEvent<DeckMessage>) => handleMessage(event.data),
        );
        applyHash();
        channel.postMessage({ type: 'hello' } satisfies DeckMessage);
        window.addEventListener('hashchange', applyHash);

        return () => {
            window.removeEventListener('hashchange', applyHash);
            channel.close();
            channelRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (!leaving) {
            return;
        }

        const timeout = window.setTimeout(() => setLeaving(null), exitDuration);

        return () => window.clearTimeout(timeout);
    }, [leaving]);

    return { position, leaving, goTo, next, previous };
}
