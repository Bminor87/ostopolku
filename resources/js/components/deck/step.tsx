import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

type StepProps = {
    /** The step at which the content appears. */
    at: number;
    /** The step at which the content disappears again, if it should. */
    until?: number;
    children: ReactNode;
    as?: ElementType;
    from?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
    /** Delay in milliseconds, for staggering items of the same step. */
    delay?: number;
    className?: string;
    style?: CSSProperties;
};

const hiddenTransforms: Record<NonNullable<StepProps['from']>, string> = {
    up: 'translate-y-10',
    down: '-translate-y-10',
    left: 'translate-x-16',
    right: '-translate-x-16',
    scale: 'scale-90',
    none: '',
};

/**
 * Content that is revealed when the presenter advances to a given step.
 */
export function Step({
    at,
    until,
    children,
    as: Component = 'div',
    from = 'up',
    delay = 0,
    className,
    style,
}: StepProps) {
    const step = useDeckStep();
    const isVisible = step >= at && (until === undefined || step < until);

    return (
        <Component
            aria-hidden={!isVisible}
            style={{
                ...style,
                transitionDelay: isVisible ? `${delay}ms` : '0ms',
            }}
            className={cn(
                'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isVisible
                    ? 'blur-0 opacity-100'
                    : cn(
                          'pointer-events-none opacity-0 blur-sm',
                          hiddenTransforms[from],
                      ),
                className,
            )}
        >
            {children}
        </Component>
    );
}
