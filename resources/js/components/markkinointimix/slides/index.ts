import type { ComponentType } from 'react';
import type { SlideDefinition } from '@/components/deck/types';
import { Kansi } from '@/components/markkinointimix/slides/alku';
import {
    AnalyysiTaulukko,
    AnalyysiTutka,
    Suositukset,
} from '@/components/markkinointimix/slides/analyysi';
import {
    Brandi,
    BrandiMaine,
} from '@/components/markkinointimix/slides/brandi';
import {
    Ansainta,
    Operointi,
    Strategiat,
} from '@/components/markkinointimix/slides/hinta';
import {
    Kiitos,
    Reflektointi,
    sourcePages,
} from '@/components/markkinointimix/slides/lopuksi';
import {
    Henkilosto,
    Palvelulupaus,
    Prosessi,
    ProsessiArvio,
    Sisainen,
    Ymparisto,
} from '@/components/markkinointimix/slides/palvelu';
import {
    Kanavat,
    Saatavuus,
} from '@/components/markkinointimix/slides/saatavuus';
import {
    Erottautuminen,
    Tarjooma,
    Tuote360,
    Yritys,
} from '@/components/markkinointimix/slides/tuote';
import {
    VastuuKolme,
    VastuuSdg,
} from '@/components/markkinointimix/slides/vastuullisuus';
import {
    AnsaitutMediat,
    Mediakartta,
    OmatMediat,
    OstetutMediat,
    ViestintaMuodot,
} from '@/components/markkinointimix/slides/viestinta';
import type { DeckSectionKey } from '@/data/markkinointimix/sections';
import { sourcesForSlide } from '@/data/markkinointimix/slide-sources';

type SlideOptions = Pick<
    SlideDefinition,
    'transition' | 'bare' | 'stepMap' | 'backMatter'
>;

function slide(
    id: string,
    section: DeckSectionKey,
    title: string,
    steps: number,
    component: ComponentType,
    options: SlideOptions = {},
): SlideDefinition {
    return {
        id,
        section,
        title,
        steps,
        component,
        sources: sourcesForSlide(id),
        ...options,
    };
}

/**
 * An appendix slide: shown complete, with no reveal steps and no speech. Its
 * accent colour and its place in the script come from the appendix section.
 */
function appendix(
    id: string,
    title: string,
    component: ComponentType,
): SlideDefinition {
    return slide(id, 'liitteet', title, 0, component, {
        stepMap: [99],
        backMatter: true,
    });
}

/**
 * The presentation in order. Slide ids tie each slide to its sources
 * (slide-sources.ts) and to its part of the script (script.ts). The number
 * is how many key presses the slide takes after its initial state, and the
 * step map says which of the slide's own reveal steps each press shows, so
 * that one press can reveal several things at once.
 *
 * The spoken presentation ends at the thank-you slide. The reference list and
 * the appendix slides after it are back matter: they complete the assignment
 * but are not presented.
 */
export const slides: SlideDefinition[] = [
    slide('kansi', 'alku', 'Kansi', 0, Kansi, { bare: true }),

    slide('yritys', 'yritys', 'Native Instruments lyhyesti', 2, Yritys, {
        transition: 'rise',
        stepMap: [0, 2, 3],
    }),
    slide(
        'tarjooma',
        'yritys',
        'Tarjooma: lajitelma ja valikoima',
        1,
        Tarjooma,
        { stepMap: [3, 4] },
    ),
    slide(
        'erottautuminen',
        'yritys',
        'Tarve ja erottautuminen',
        1,
        Erottautuminen,
        { stepMap: [1, 2] },
    ),

    slide('brandi', 'brandi', 'Brändi', 1, Brandi, {
        transition: 'rise',
        stepMap: [4, 5],
    }),

    slide(
        'strategiat',
        'hinta',
        'Ansaintalogiikka ja hinnoittelustrategiat',
        1,
        Strategiat,
        { transition: 'rise', stepMap: [2, 3] },
    ),
    slide('operointi', 'hinta', 'Hinnalla operointi', 1, Operointi, {
        stepMap: [3, 4],
    }),

    slide('kanavat', 'saatavuus', 'Saatavuus ja palveluympäristö', 1, Kanavat, {
        transition: 'rise',
        stepMap: [3, 4],
    }),

    slide('omat-mediat', 'viestinta', 'Omat mediat', 0, OmatMediat, {
        transition: 'rise',
        stepMap: [2],
    }),
    slide('ostetut-mediat', 'viestinta', 'Ostetut mediat', 1, OstetutMediat, {
        stepMap: [1, 2],
    }),
    slide(
        'ansaitut-mediat',
        'viestinta',
        'Ansaitut mediat',
        1,
        AnsaitutMediat,
        { stepMap: [1, 2] },
    ),

    slide(
        'henkilosto',
        'henkilosto',
        'Ihmiset kilpailukeinona',
        1,
        Henkilosto,
        { transition: 'rise', stepMap: [2, 3] },
    ),
    slide('palvelulupaus', 'henkilosto', 'Palvelulupaus', 1, Palvelulupaus, {
        stepMap: [2, 3],
    }),

    slide(
        'prosessi-arvio',
        'prosessit',
        'Asiakkaiden arvio prosessista',
        1,
        ProsessiArvio,
        { transition: 'rise', stepMap: [2, 3] },
    ),

    slide(
        'vastuu-kolme',
        'vastuullisuus',
        'Vastuullisuuden kolme näkökulmaa',
        0,
        VastuuKolme,
        { transition: 'rise', stepMap: [3] },
    ),
    slide(
        'vastuu-sdg',
        'vastuullisuus',
        'YK:n tavoitteet ja kiertotalous',
        1,
        VastuuSdg,
        { stepMap: [2, 3] },
    ),

    slide('analyysi-tutka', 'analyysi', 'Kokonaiskuva', 2, AnalyysiTutka, {
        transition: 'zoom',
        stepMap: [1, 2, 3],
    }),
    slide('suositukset', 'analyysi', 'Viisi kehitysehdotusta', 1, Suositukset, {
        stepMap: [2, 3],
    }),

    slide('reflektointi', 'reflektointi', 'Reflektointi', 0, Reflektointi, {
        transition: 'rise',
        stepMap: [1],
    }),
    slide('kiitos', 'reflektointi', 'Kiitos', 0, Kiitos, {
        bare: true,
        transition: 'zoom',
    }),

    ...sourcePages.map((component, index) =>
        slide(
            `lahteet-${index + 1}`,
            'lahteet',
            `Lähteet ${index + 1} / ${sourcePages.length}`,
            0,
            component,
            {
                backMatter: true,
                ...(index === 0 ? { transition: 'rise' as const } : {}),
            },
        ),
    ),

    appendix('tuote-360', 'NI 360: tuotteen kolme kerrosta', Tuote360),
    appendix('brandi-maine', 'Brändi asiakkaan päässä', BrandiMaine),
    appendix('ansainta', 'Ansaintalogiikka: neljä rahavirtaa', Ansainta),
    appendix('saatavuus', 'Ulkoinen ja sisäinen saatavuus', Saatavuus),
    appendix(
        'viestinta-muodot',
        'Markkinointiviestinnän muodot',
        ViestintaMuodot,
    ),
    appendix('mediakartta', 'Mediakartta', Mediakartta),
    appendix('ymparisto', 'Palveluympäristö', Ymparisto),
    appendix('sisainen', 'Sisäinen markkinointi', Sisainen),
    appendix('prosessi', 'Palveluprosessi', Prosessi),
    appendix(
        'analyysi-taulukko',
        'Onnistumiset ja kehitystarpeet',
        AnalyysiTaulukko,
    ),
];
