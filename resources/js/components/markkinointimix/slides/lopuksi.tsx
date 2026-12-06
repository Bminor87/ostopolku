import type { ComponentType } from 'react';
import { SevenPRing } from '@/components/deck/seven-p-ring';
import { Panel, SlideFrame } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { sevenP } from '@/data/markkinointimix/sections';
import { deckSources } from '@/data/markkinointimix/sources';
import type { DeckSource } from '@/data/markkinointimix/sources';

const reflection = [
    {
        title: 'Mitä opin',
        color: 'var(--segment-d)',
        points: [
            'Markkinointimix on kokonaisuus: yksi heikko kilpailukeino voi mitätöidä vahvan tuotteen.',
            'Palvelun kolme P:tä jäävät helposti piiloon, koska niistä yritys kertoo itse vähiten.',
            'Lähdekritiikki: yrityksen oma viestintä ja riippumattomat lähteet kertoivat eri tarinan, ja tarvitsin molemmat.',
        ],
    },
    {
        title: 'Miten työskentelin',
        color: 'var(--segment-c)',
        points: [
            'Tein työn yksin, joten vastasin aiheen rajauksesta, tiedonhausta, analyysista ja esittämisestä.',
            'Jatkoin oppimistehtävän 1 yritystä ja persoonaa, mikä syvensi ymmärrystä.',
            'Toteutin esityksen verkkosovelluksena, jotta animaatiot tukevat puhetta.',
        ],
    },
    {
        title: 'Mitä tekisin toisin',
        color: 'var(--brand)',
        points: [
            'Haastattelisin NI 360 -tilaajaa tai jälleenmyyjää: henkilöstöosuus jäi osin valistuneiden arvausten varaan.',
            'Aloittaisin tiedonhaun aiemmin, koska yrityksen tilanne muuttui kesken työn.',
            'Tiimissä näkökulmia olisi ollut useampia.',
        ],
    },
];

export function Reflektointi() {
    return (
        <SlideFrame
            title="Reflektointi: oppiminen ja työskentely"
            className="flex flex-col gap-5"
        >
            <div className="grid grid-cols-3 gap-5">
                {reflection.map((column, index) => (
                    <Step
                        key={column.title}
                        at={0}
                        from="up"
                        delay={index * 150}
                    >
                        <Panel accent={column.color} className="h-full py-6">
                            <h3
                                className="text-[30px] font-semibold"
                                style={{ color: column.color }}
                            >
                                {column.title}
                            </h3>
                            <ul className="mt-3 flex flex-col gap-3">
                                {column.points.map((point) => (
                                    <li
                                        key={point}
                                        className="flex gap-3 text-[24px] leading-snug text-pretty"
                                    >
                                        <span
                                            className="mt-3 size-2 shrink-0 rounded-full"
                                            style={{ background: column.color }}
                                        />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </Panel>
                    </Step>
                ))}
            </div>

            <Step at={1}>
                <Panel className="border-segment-a/50 bg-segment-a/10 py-5">
                    <h3 className="text-[24px] font-semibold text-segment-a">
                        Tekoälyn käyttö
                    </h3>
                    <p className="mt-2 text-[22px] leading-snug text-pretty">
                        Käytin Claude Code -työkalua (Anthropic, kielimalli
                        Claude Fable 5.2) tiedonhakuun, kuvakaappausten
                        ottamiseen, esityksen ohjelmointiin ja käsikirjoituksen
                        luonnosteluun. Valitsin aiheen ja näkökulman, tein
                        päätökset ja tarkistin sisällön itse. Tekoälyä ei ole
                        käytetty lähteenä, vaan tiedot on tarkistettu
                        alkuperäisistä lähteistä. Tarkempi kuvaus on sovelluksen
                        Tekoäly-sivulla.
                    </p>
                </Panel>
            </Step>
        </SlideFrame>
    );
}

/*
 * The reference list is split into slides of three columns. Entries are
 * measured by an estimate of how many lines they wrap to.
 */
const CHARACTERS_PER_LINE = 68;
const LINE_HEIGHT = 20;
const ENTRY_GAP = 9;
const COLUMN_HEIGHT = 770;
const COLUMNS_PER_SLIDE = 3;

function sourceText(source: DeckSource): string {
    return [
        source.entry,
        source.url && `Luettavissa: ${source.url}.`,
        source.accessed && `Luettu: ${source.accessed}.`,
    ]
        .filter(Boolean)
        .join(' ');
}

function estimateHeight(source: DeckSource): number {
    const lines = Math.ceil(sourceText(source).length / CHARACTERS_PER_LINE);

    return lines * LINE_HEIGHT + ENTRY_GAP;
}

const sourceColumns = deckSources.reduce<DeckSource[][]>(
    (columns, source) => {
        const current = columns[columns.length - 1];
        const used = current.reduce(
            (total, item) => total + estimateHeight(item),
            0,
        );

        if (used + estimateHeight(source) > COLUMN_HEIGHT) {
            columns.push([source]);
        } else {
            current.push(source);
        }

        return columns;
    },
    [[]],
);

export const sourcePageCount = Math.ceil(
    sourceColumns.length / COLUMNS_PER_SLIDE,
);

function SourcesPage({ page }: { page: number }) {
    const columns = sourceColumns.slice(
        page * COLUMNS_PER_SLIDE,
        (page + 1) * COLUMNS_PER_SLIDE,
    );

    return (
        <div className="absolute inset-0 flex flex-col px-28 pt-36 pb-16">
            <h2 className="text-[44px] leading-none font-semibold tracking-tight">
                Lähteet{' '}
                <span className="text-muted-foreground">
                    {page + 1} / {sourcePageCount}
                </span>
            </h2>
            <div className="mt-6 grid min-h-0 flex-1 grid-cols-3 gap-10">
                {columns.map((column, index) => (
                    <ul
                        key={index}
                        className="flex flex-col text-[15px] leading-[20px] [overflow-wrap:anywhere] text-white/85"
                        style={{ gap: ENTRY_GAP }}
                    >
                        {column.map((source) => (
                            <li key={source.id}>
                                {source.entry}
                                {source.url && (
                                    <>
                                        {' '}
                                        Luettavissa:{' '}
                                        <a
                                            href={source.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-segment-d underline-offset-2 hover:underline"
                                        >
                                            {source.url}
                                        </a>
                                        .
                                    </>
                                )}
                                {source.accessed &&
                                    ` Luettu: ${source.accessed}.`}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

/** One slide component per page of the reference list. */
export const sourcePages: ComponentType[] = Array.from(
    { length: sourcePageCount },
    (_, page) =>
        function SourcesSlide() {
            return <SourcesPage page={page} />;
        },
);

const allP = sevenP.map((item) => item.key);

export function Kiitos() {
    return (
        <div className="absolute inset-0 flex items-center justify-center gap-24 px-28">
            <SevenPRing
                size={520}
                highlights={allP}
                className="shrink-0 animate-[deck-zoom-in_1.2s_both]"
            >
                <span className="animate-deck-pulse text-[96px] font-semibold tracking-tight">
                    7P
                </span>
            </SevenPRing>
            <div className="flex max-w-[900px] flex-col gap-7">
                <h2 className="animate-[fade-up_0.9s_0.2s_both] text-[120px] leading-none font-semibold tracking-tight">
                    Kiitos!
                </h2>
                <p className="animate-[fade-up_0.9s_0.4s_both] text-[40px] leading-snug text-pretty text-muted-foreground">
                    Tuote saa aloittamaan tilauksen. Hinta ja palvelu
                    ratkaisevat, jatkuuko se.
                </p>
                <p className="animate-[fade-up_0.9s_0.6s_both] text-[34px] font-semibold text-brand">
                    Kysymyksiä?
                </p>
                <p className="animate-[fade-up_0.9s_0.8s_both] text-[24px] text-muted-foreground">
                    Jesse Hellman · MAR001HH1A Asiakasymmärrys ja markkinointi
                </p>
            </div>
        </div>
    );
}
