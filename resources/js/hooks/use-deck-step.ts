import { createContext, useContext } from 'react';

/**
 * The reveal step of the slide a component is rendered in. Step 0 is the
 * slide's initial state; every key press advances it by one.
 */
export const DeckStepContext = createContext(0);

export function useDeckStep(): number {
    return useContext(DeckStepContext);
}
