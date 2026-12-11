import type { ComponentType } from 'react';
import type { DeckSectionKey } from '@/data/markkinointimix/sections';

/**
 * A source id, optionally with a locator such as a chapter. `full` names
 * every author, as the citation guide requires on first mention.
 */
export type DeckCiteItem = string | { id: string; at?: string; full?: boolean };

export type SlideDefinition = {
    id: string;
    section: DeckSectionKey;
    /** Title shown in the overview, the presenter view and the script. */
    title: string;
    /** Number of reveal steps after the slide's initial state. */
    steps: number;
    /**
     * Maps each step of the deck to a reveal step of the slide component, so
     * that several reveals can share one key press. The last entry is used
     * for any later step.
     */
    stepMap?: number[];
    /** Appendix and reference slides that follow the spoken presentation. */
    backMatter?: boolean;
    /** Sources cited on the slide, listed in its footer. */
    sources?: DeckCiteItem[];
    transition?: 'slide' | 'zoom' | 'rise';
    /** Hides the section kicker, the 7P ring and the footer. */
    bare?: boolean;
    component: ComponentType;
};

export type ScriptBlock = {
    /** The reveal step during which this paragraph is spoken. */
    step: number;
    text: string;
};

export type SlideScript = {
    /** Matches the id of the slide the text belongs to. */
    id: string;
    blocks: ScriptBlock[];
    /** Educated guesses made on this slide, stated openly in the script. */
    guesses?: string[];
};

export type DeckPosition = { index: number; step: number };

/** Number of slides in the spoken presentation, before the back matter. */
export function countMainSlides(slides: SlideDefinition[]): number {
    const firstBackMatter = slides.findIndex((slide) => slide.backMatter);

    return firstBackMatter === -1 ? slides.length : firstBackMatter;
}
