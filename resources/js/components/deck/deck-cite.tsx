import { Fragment } from 'react';
import type { DeckCiteItem } from '@/components/deck/types';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import {
    formatDeckSource,
    getDeckSource,
} from '@/data/markkinointimix/sources';

function normalise(item: DeckCiteItem): {
    id: string;
    at?: string;
    full?: boolean;
} {
    return typeof item === 'string' ? { id: item } : item;
}

/**
 * A list of citations in Haaga-Helia format without the surrounding
 * brackets, e.g. "Roche 8.5.2024; Splice s.a." Hovering a citation shows its
 * full entry in the reference list.
 */
export function DeckCiteList({ refs }: { refs: DeckCiteItem[] }) {
    return (
        <>
            {refs.map(normalise).map((item, index) => {
                const source = getDeckSource(item.id);

                return (
                    <Fragment key={`${item.id}-${item.at ?? ''}`}>
                        {index > 0 && '; '}
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <span className="cursor-help rounded-sm decoration-dotted underline-offset-4 transition-colors hover:text-brand hover:underline">
                                    {item.full ? source.citeFull : source.cite}
                                    {item.at && `, ${item.at}`}
                                </span>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-md bg-popover p-3 text-left text-xs leading-relaxed text-popover-foreground shadow-xl ring-1 ring-border [&>span>svg]:bg-popover [&>span>svg]:fill-popover">
                                {formatDeckSource(source)}
                            </TooltipContent>
                        </Tooltip>
                    </Fragment>
                );
            })}
        </>
    );
}

/** An in-text citation in brackets, for captions and body text. */
export function DeckCite({ refs }: { refs: DeckCiteItem | DeckCiteItem[] }) {
    return (
        <span className="text-muted-foreground">
            {' ('}
            <DeckCiteList refs={Array.isArray(refs) ? refs : [refs]} />)
        </span>
    );
}
