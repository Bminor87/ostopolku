import { SevenPRing } from '@/components/deck/seven-p-ring';
import { Insight, SlideFrame, Tag } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { deckSections, sevenP } from '@/data/markkinointimix/sections';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

const waveBars = Array.from(
    { length: 56 },
    (_, index) => 0.2 + Math.abs(Math.sin(index * 0.47)) * 0.8,
);

const allP = sevenP.map((item) => item.key);
const fourP = allP.slice(0, 4);

const agenda = deckSections.filter((section) =>
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].includes(
        section.number ?? '',
    ),
);

/**
 * The English name of a competitive tool in parentheses, with the initial
 * that gives the 4P and 7P models their name picked out.
 */
function English({ word }: { word: string }) {
    return (
        <span className="text-muted-foreground italic">
            (
            <span className="font-semibold text-foreground not-italic">
                {word.charAt(0)}
            </span>
            {word.slice(1)})
        </span>
    );
}

export function Kansi() {
    return (
        <div className="absolute inset-0 flex items-center gap-16 px-28">
            <div className="flex min-w-0 flex-1 flex-col gap-9">
                <div className="flex flex-wrap items-center gap-3 text-[22px] font-medium">
                    <span className="animate-pop rounded-full bg-brand px-5 py-1.5 text-brand-foreground">
                        Oppimistehtävä 2
                    </span>
                    <span className="animate-pop rounded-full border border-white/25 px-5 py-1.5 text-muted-foreground [animation-delay:0.15s]">
                        MAR001HH1A Asiakasymmärrys ja markkinointi
                    </span>
                </div>

                <h1 className="animate-[fade-up_0.9s_0.2s_both] text-[112px] leading-[0.98] font-semibold tracking-tight">
                    Native Instruments 360
                    <span className="mt-3 block animate-shimmer bg-gradient-to-r from-brand via-segment-b to-segment-a bg-[length:200%_auto] bg-clip-text text-[84px] text-transparent">
                        ja seitsemän kilpailukeinoa
                    </span>
                </h1>

                <p className="max-w-[900px] animate-[fade-up_0.9s_0.4s_both] text-[34px] leading-snug text-pretty text-muted-foreground">
                    Markkinointimix yrityksessä, jonka tuote on alan standardi –
                    ja jonka vuosi on ollut kaikkea muuta kuin vakaa.
                </p>

                <div
                    className="flex h-16 animate-[fade-up_0.9s_0.55s_both] items-end gap-1"
                    aria-hidden
                >
                    {waveBars.map((height, index) => (
                        <span
                            key={index}
                            className="w-2.5 origin-bottom animate-wave rounded-full bg-gradient-to-t from-brand to-segment-a"
                            style={{
                                height: `${height * 100}%`,
                                animationDelay: `${index * 0.06}s`,
                            }}
                        />
                    ))}
                </div>

                <p className="animate-[fade-up_0.9s_0.7s_both] text-[26px] text-muted-foreground">
                    <span className="font-semibold text-foreground">
                        Jesse Hellman
                    </span>{' '}
                    · Haaga-Helia ammattikorkeakoulu · joulukuu 2026
                </p>
            </div>

            <SevenPRing
                size={640}
                highlights={allP}
                showLabels
                className="shrink-0 animate-[deck-zoom-in_1.4s_0.3s_both]"
            >
                <span className="animate-deck-pulse text-[120px] font-semibold tracking-tight">
                    7P
                </span>
            </SevenPRing>
        </div>
    );
}

export function Kehys() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Markkinointimix: neljästä seitsemään"
            className="grid grid-cols-[680px_1fr] items-center gap-12"
        >
            <SevenPRing
                size={680}
                highlights={step === 0 ? fourP : allP}
                drawn={step === 0 ? 4 : 7}
                showLabels
            >
                <span
                    key={step === 0 ? '4P' : '7P'}
                    className="animate-pop text-[110px] font-semibold tracking-tight"
                >
                    {step === 0 ? '4P' : '7P'}
                </span>
            </SevenPRing>

            <div className="flex flex-col gap-5">
                <div>
                    <Tag kind="teoria" />
                    <p className="mt-3 text-[28px] leading-snug text-pretty">
                        Markkinointimix on{' '}
                        <strong>kilpailukeinojen kokonaisuus</strong>, jolla
                        yritys vaikuttaa asiakkaisiin ja tavoittelee
                        markkinoinnin tavoitteitaan. Klassikko on 4P. Nimi tulee
                        englannista: tuote <English word="Product" />, hinta{' '}
                        <English word="Price" />, saatavuus{' '}
                        <English word="Place" /> ja viestintä{' '}
                        <English word="Promotion" />.
                    </p>
                </div>

                <Step at={1}>
                    <p className="text-[28px] leading-snug text-pretty">
                        Palveluissa neljä ei riitä. Mukaan tulevat{' '}
                        <strong className="text-brand">ihmiset</strong>{' '}
                        <English word="People" />,{' '}
                        <strong className="text-segment-c">prosessit</strong>{' '}
                        <English word="Processes" /> ja{' '}
                        <strong className="text-segment-b">
                            palveluympäristö
                        </strong>{' '}
                        <English word="Physical evidence" />.
                    </p>
                </Step>

                <Step at={2}>
                    <p className="mb-2 text-[20px] font-semibold tracking-widest text-muted-foreground uppercase">
                        Esityksen kulku
                    </p>
                    <ol className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-8 gap-y-1.5">
                        {agenda.map((section, index) => (
                            <li
                                key={section.key}
                                className={cn(
                                    'flex items-center gap-3 text-[23px] transition-all duration-500',
                                    step >= 2
                                        ? 'translate-x-0 opacity-100'
                                        : 'translate-x-6 opacity-0',
                                )}
                                style={{
                                    transitionDelay: `${index * 60}ms`,
                                }}
                            >
                                <span
                                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-[17px] font-semibold text-black"
                                    style={{ background: section.color }}
                                >
                                    {section.number}
                                </span>
                                {section.title}
                            </li>
                        ))}
                    </ol>
                </Step>

                <Step at={3}>
                    <Insight label="Väitteeni">
                        Tuote saa asiakkaan aloittamaan tilauksen. Jatkaako hän
                        sitä, riippuu hinnasta ja palvelusta eli ihmisistä ja
                        prosesseista. Juuri ne ovat NI:n heikoimmat
                        kilpailukeinot.
                    </Insight>
                </Step>
            </div>
        </SlideFrame>
    );
}
