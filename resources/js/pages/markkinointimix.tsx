import { Head } from '@inertiajs/react';
import { Deck } from '@/components/deck/deck';
import { PresenterView } from '@/components/deck/presenter-view';
import { slides } from '@/components/markkinointimix/slides';
import { scriptsBySlide } from '@/data/markkinointimix/script';

type MarkkinointimixProps = {
    /** Renders the presenter's window instead of the audience view. */
    presenter?: boolean;
};

export default function Markkinointimix({
    presenter = false,
}: MarkkinointimixProps) {
    return (
        <>
            <Head
                title={
                    presenter
                        ? 'Esittäjän näkymä – Markkinointimix'
                        : 'Markkinointimix – Native Instruments 360'
                }
            />
            {presenter ? (
                <PresenterView
                    slides={slides}
                    scripts={scriptsBySlide}
                    targetMinutes={18}
                />
            ) : (
                <Deck slides={slides} />
            )}
        </>
    );
}
