import type { ComponentType } from 'react';
import type { SlideDefinition } from '@/components/deck/types';
import { Kansi, Kehys } from '@/components/markkinointimix/slides/alku';
import {
    AnalyysiTaulukko,
    AnalyysiTutka,
    Suositukset,
} from '@/components/markkinointimix/slides/analyysi';
import {
    BrandiIdentiteetti,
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

function slide(
    id: string,
    section: DeckSectionKey,
    title: string,
    steps: number,
    component: ComponentType,
    options: Pick<SlideDefinition, 'transition' | 'bare'> = {},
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
 * The presentation in order. Slide ids tie each slide to its sources
 * (slide-sources.ts) and to its part of the script (script.ts). The number
 * is how many reveal steps the slide has after its initial state.
 */
export const slides: SlideDefinition[] = [
    slide('kansi', 'alku', 'Kansi', 0, Kansi, { bare: true }),
    slide('kehys', 'alku', 'Markkinointimix: neljästä seitsemään', 3, Kehys, {
        transition: 'zoom',
    }),

    slide('yritys', 'yritys', 'Native Instruments lyhyesti', 3, Yritys, {
        transition: 'rise',
    }),
    slide(
        'tarjooma',
        'yritys',
        'Tarjooma: lajitelma ja valikoima',
        4,
        Tarjooma,
    ),
    slide(
        'tuote-360',
        'yritys',
        'NI 360: tuotteen kolme kerrosta',
        4,
        Tuote360,
    ),
    slide(
        'erottautuminen',
        'yritys',
        'Tarve ja erottautuminen',
        3,
        Erottautuminen,
    ),

    slide(
        'brandi-identiteetti',
        'brandi',
        'Brändin tunnisteet',
        4,
        BrandiIdentiteetti,
        { transition: 'rise' },
    ),
    slide('brandi-maine', 'brandi', 'Brändi asiakkaan päässä', 3, BrandiMaine),

    slide('ansainta', 'hinta', 'Ansaintalogiikka', 4, Ansainta, {
        transition: 'rise',
    }),
    slide('strategiat', 'hinta', 'Hinnoittelustrategiat', 3, Strategiat),
    slide('operointi', 'hinta', 'Hinnalla operointi', 4, Operointi),

    slide('kanavat', 'saatavuus', 'Jakelukanavat', 4, Kanavat, {
        transition: 'rise',
    }),
    slide(
        'saatavuus',
        'saatavuus',
        'Ulkoinen ja sisäinen saatavuus',
        3,
        Saatavuus,
    ),

    slide(
        'viestinta-muodot',
        'viestinta',
        'Markkinointiviestinnän muodot',
        3,
        ViestintaMuodot,
        { transition: 'rise' },
    ),
    slide('omat-mediat', 'viestinta', 'Omat mediat', 2, OmatMediat),
    slide('ostetut-mediat', 'viestinta', 'Ostetut mediat', 2, OstetutMediat),
    slide('ansaitut-mediat', 'viestinta', 'Ansaitut mediat', 2, AnsaitutMediat),
    slide('mediakartta', 'viestinta', 'Mediakartta', 4, Mediakartta),

    slide('ymparisto', 'ymparisto', 'Palveluympäristö', 2, Ymparisto, {
        transition: 'rise',
    }),

    slide(
        'henkilosto',
        'henkilosto',
        'Ihmiset kilpailukeinona',
        3,
        Henkilosto,
        {
            transition: 'rise',
        },
    ),
    slide('sisainen', 'henkilosto', 'Sisäinen markkinointi', 4, Sisainen),
    slide('palvelulupaus', 'henkilosto', 'Palvelulupaus', 3, Palvelulupaus),

    slide('prosessi', 'prosessit', 'Palveluprosessi', 4, Prosessi, {
        transition: 'rise',
    }),
    slide(
        'prosessi-arvio',
        'prosessit',
        'Asiakkaiden arvio prosessista',
        3,
        ProsessiArvio,
    ),

    slide(
        'vastuu-kolme',
        'vastuullisuus',
        'Vastuullisuuden kolme näkökulmaa',
        3,
        VastuuKolme,
        { transition: 'rise' },
    ),
    slide(
        'vastuu-sdg',
        'vastuullisuus',
        'YK:n tavoitteet ja kiertotalous',
        3,
        VastuuSdg,
    ),

    slide('analyysi-tutka', 'analyysi', 'Kokonaiskuva', 3, AnalyysiTutka, {
        transition: 'zoom',
    }),
    slide(
        'analyysi-taulukko',
        'analyysi',
        'Onnistumiset ja kehitystarpeet',
        3,
        AnalyysiTaulukko,
    ),
    slide('suositukset', 'analyysi', 'Viisi kehitysehdotusta', 3, Suositukset),

    slide('reflektointi', 'reflektointi', 'Reflektointi', 1, Reflektointi, {
        transition: 'rise',
    }),

    ...sourcePages.map((component, index) =>
        slide(
            `lahteet-${index + 1}`,
            'lahteet',
            `Lähteet ${index + 1} / ${sourcePages.length}`,
            0,
            component,
            index === 0 ? { transition: 'rise' } : {},
        ),
    ),

    slide('kiitos', 'lahteet', 'Kiitos', 0, Kiitos, {
        bare: true,
        transition: 'zoom',
    }),
];
