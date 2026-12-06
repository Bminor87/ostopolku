import { useEffect, useState } from 'react';

/**
 * Progress of a count-up animation, eased from 0 to 1 once it is active.
 * Components that share the same duration stay in step with each other.
 */
export function useCountUp(isActive: boolean, duration = 1400): number {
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

    return isActive ? progress : 0;
}
