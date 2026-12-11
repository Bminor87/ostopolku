import { Head, Link } from '@inertiajs/react';
import { Download, FileText, MonitorPlay, Printer } from 'lucide-react';
import { countMainSlides } from '@/components/deck/types';
import type { SlideDefinition, SlideScript } from '@/components/deck/types';
import { slides } from '@/components/markkinointimix/slides';
import { scriptsBySlide } from '@/data/markkinointimix/script';
import { deckSections } from '@/data/markkinointimix/sections';
import type { DeckSection } from '@/data/markkinointimix/sections';
import { deckSources, formatDeckSource } from '@/data/markkinointimix/sources';
import { createDocx } from '@/lib/docx';
import type { DocxParagraph } from '@/lib/docx';
import { markkinointimix } from '@/routes';

type OutlineSlide = {
    number: number;
    slide: SlideDefinition;
    script?: SlideScript;
};

type OutlineSection = { section: DeckSection; slides: OutlineSlide[] };

const TITLE =
    'Käsikirjoitus: Native Instruments 360 ja seitsemän kilpailukeinoa';
const SUBTITLE =
    'Oppimistehtävä 2: Markkinointimix · MAR001HH1A Asiakasymmärrys ja markkinointi · Jesse Hellman · Haaga-Helia ammattikorkeakoulu';
const PDF_PATH = '/tiedostot/markkinointimix-kasikirjoitus.pdf';
/** Measured from the presenter's own recording, pauses and clicks included. */
const WORDS_PER_MINUTE = 66;

const talkSlides = slides.slice(0, countMainSlides(slides));
const backMatterSlides = slides.slice(talkSlides.length);

const instructions = [
    'Käsikirjoitus etenee samassa järjestyksessä kuin esitys. Jokaisella dialla on oma otsikkonsa ja numeronsa.',
    'Merkintä KLIKKAA tarkoittaa, että painat nuolta oikealle (tai klikkeriä) ennen kuin luet kappaleen: dialle ilmestyy silloin se asia, josta puhut.',
    'Kun dian teksti loppuu, seuraava painallus vaihtaa dian.',
    'Valistuneet arvaukset ja omat tulkinnat on merkitty erikseen. Ne on hyvä sanoa ääneen arvioiksi.',
    `Puhuttava esitys päättyy Kiitos-diaan. Sen jälkeen tulevat lähdeluettelo ja liitediat (yhteensä ${backMatterSlides.length} diaa), joista ei puhuta.`,
];

/** Groups the spoken slides by section, in presentation order. */
const outline: OutlineSection[] = deckSections
    .map((section) => ({
        section,
        slides: talkSlides
            .map((slide, index) => ({
                number: index + 1,
                slide,
                script: scriptsBySlide[slide.id],
            }))
            .filter(({ slide }) => slide.section === section.key),
    }))
    .filter(({ slides: sectionSlides }) => sectionSlides.length > 0);

const wordCount = Object.values(scriptsBySlide)
    .flatMap((script) => script.blocks)
    .reduce((total, block) => total + block.text.split(/\s+/).length, 0);

const clickCount =
    talkSlides.reduce((total, slide) => total + slide.steps, 0) +
    talkSlides.length -
    1;

const duration = `noin ${Math.round(wordCount / WORDS_PER_MINUTE)} min`;

const stats = [
    { value: String(talkSlides.length), label: 'puhuttavaa diaa' },
    { value: String(clickCount), label: 'painallusta' },
    { value: wordCount.toLocaleString('fi-FI'), label: 'sanaa' },
    { value: duration, label: 'nauhoituksesta mitatulla puhenopeudella' },
];

function sectionHeading(section: DeckSection): string {
    return section.number
        ? `${section.number} ${section.title}`
        : section.key === 'alku'
          ? 'Aloitus'
          : section.title;
}

function slideHeading({ number, slide }: OutlineSlide): string {
    return `Dia ${number}: ${slide.title}`;
}

/** The whole script as Word paragraphs, mirroring the page. */
function buildDocument(): DocxParagraph[] {
    const paragraphs: DocxParagraph[] = [
        { style: 'Title', runs: [{ text: TITLE }] },
        { style: 'Subtitle', runs: [{ text: SUBTITLE }] },
        {
            runs: [
                {
                    text: `${talkSlides.length} puhuttavaa diaa · ${clickCount} painallusta · ${wordCount.toLocaleString('fi-FI')} sanaa · ${duration}`,
                    bold: true,
                },
            ],
        },
        ...instructions.map((instruction): DocxParagraph => ({
            style: 'Note',
            runs: [{ text: instruction }],
        })),
    ];

    for (const { section, slides: sectionSlides } of outline) {
        paragraphs.push({
            style: 'Heading1',
            runs: [{ text: sectionHeading(section) }],
        });

        for (const item of sectionSlides) {
            paragraphs.push({
                style: 'Heading2',
                runs: [{ text: slideHeading(item) }],
            });

            if (!item.script) {
                paragraphs.push({
                    style: 'Note',
                    runs: [{ text: 'Ei puhetta. Siirry seuraavaan diaan.' }],
                });
                continue;
            }

            item.script.blocks.forEach((block, index) => {
                const previous = item.script?.blocks[index - 1];
                const isNewStep =
                    block.step > 0 && block.step !== previous?.step;

                paragraphs.push({
                    runs: [
                        ...(isNewStep
                            ? [
                                  {
                                      text: `[KLIKKAA ${block.step}]  `,
                                      bold: true,
                                      color: 'C2410C',
                                  },
                              ]
                            : []),
                        { text: block.text },
                    ],
                });
            });

            for (const guess of item.script.guesses ?? []) {
                paragraphs.push({
                    style: 'Note',
                    runs: [
                        { text: 'Oma arvio: ', bold: true },
                        { text: guess },
                    ],
                });
            }
        }
    }

    paragraphs.push({
        style: 'Heading1',
        runs: [{ text: 'Lähdeluettelo' }],
    });

    for (const source of deckSources) {
        paragraphs.push({
            style: 'Source',
            runs: [{ text: formatDeckSource(source) }],
        });
    }

    return paragraphs;
}

function downloadDocx(): void {
    const url = URL.createObjectURL(createDocx(buildDocument()));
    const link = document.createElement('a');

    link.href = url;
    link.download = 'markkinointimix-kasikirjoitus.docx';
    link.click();
    URL.revokeObjectURL(url);
}

const toolbarButton =
    'flex clickable items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900';

export default function Kasikirjoitus() {
    return (
        <div className="min-h-screen bg-white text-neutral-900 print:text-[11pt]">
            <Head title="Käsikirjoitus – Markkinointimix" />

            <div className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur print:hidden">
                <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 px-6 py-3">
                    <Link
                        href={markkinointimix.url()}
                        className="flex clickable items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
                    >
                        <MonitorPlay className="size-4" />
                        Avaa esitys
                    </Link>
                    <span className="flex-1" />
                    <button
                        type="button"
                        onClick={downloadDocx}
                        className={toolbarButton}
                    >
                        <FileText className="size-4" />
                        Lataa Word (.docx)
                    </button>
                    <a href={PDF_PATH} download className={toolbarButton}>
                        <Download className="size-4" />
                        Lataa PDF
                    </a>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className={toolbarButton}
                    >
                        <Printer className="size-4" />
                        Tulosta
                    </button>
                </div>
            </div>

            <article className="mx-auto max-w-4xl px-6 py-12 print:max-w-none print:p-0">
                <header>
                    <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance">
                        {TITLE}
                    </h1>
                    <p className="mt-3 text-neutral-600">{SUBTITLE}</p>

                    <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-xl border border-neutral-200 px-4 py-3"
                            >
                                <dt className="text-xs text-neutral-500">
                                    {stat.label}
                                </dt>
                                <dd className="text-xl font-semibold">
                                    {stat.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 px-5 py-4">
                        <h2 className="font-semibold">Näin käytät</h2>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-700">
                            {instructions.map((instruction) => (
                                <li key={instruction}>{instruction}</li>
                            ))}
                        </ul>
                    </div>
                </header>

                {outline.map(({ section, slides: sectionSlides }) => (
                    <section key={section.key} className="mt-12">
                        <h2 className="border-b-2 border-orange-600 pb-2 text-2xl font-semibold text-orange-700">
                            {sectionHeading(section)}
                        </h2>

                        {sectionSlides.map((item) => (
                            <div
                                key={item.slide.id}
                                className="mt-7 break-inside-avoid"
                            >
                                <h3 className="flex flex-wrap items-baseline gap-x-3 text-lg font-semibold">
                                    {slideHeading(item)}
                                    {item.slide.steps > 0 && (
                                        <span className="text-sm font-normal text-neutral-500">
                                            {item.slide.steps} painallusta
                                            dialla
                                        </span>
                                    )}
                                </h3>

                                {!item.script && (
                                    <p className="mt-2 text-neutral-500 italic">
                                        Ei puhetta. Siirry seuraavaan diaan.
                                    </p>
                                )}

                                {item.script?.blocks.map((block, index) => {
                                    const previous =
                                        item.script?.blocks[index - 1];
                                    const isNewStep =
                                        block.step > 0 &&
                                        block.step !== previous?.step;

                                    return (
                                        <p
                                            key={`${item.slide.id}-${index}`}
                                            className="mt-3 text-[17px] leading-relaxed"
                                        >
                                            {isNewStep && (
                                                <span className="mr-2 rounded-md bg-orange-600 px-2 py-0.5 align-middle text-xs font-bold tracking-wide whitespace-nowrap text-white print:border print:border-orange-600 print:bg-transparent print:text-orange-700">
                                                    KLIKKAA {block.step}
                                                </span>
                                            )}
                                            {block.text}
                                        </p>
                                    );
                                })}

                                {item.script?.guesses?.map((guess) => (
                                    <p
                                        key={guess}
                                        className="mt-3 rounded-lg border border-dashed border-neutral-400 px-4 py-2 text-sm text-neutral-700"
                                    >
                                        <span className="font-semibold">
                                            Oma arvio:{' '}
                                        </span>
                                        {guess}
                                    </p>
                                ))}
                            </div>
                        ))}
                    </section>
                ))}

                <section className="mt-12 break-before-page">
                    <h2 className="border-b-2 border-orange-600 pb-2 text-2xl font-semibold text-orange-700">
                        Lähdeluettelo
                    </h2>
                    <ul className="mt-4 space-y-2 text-sm [overflow-wrap:anywhere]">
                        {deckSources.map((source) => (
                            <li key={source.id} className="pl-6 -indent-6">
                                {formatDeckSource(source)}
                            </li>
                        ))}
                    </ul>
                </section>
            </article>
        </div>
    );
}
