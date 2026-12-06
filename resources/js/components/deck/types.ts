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
