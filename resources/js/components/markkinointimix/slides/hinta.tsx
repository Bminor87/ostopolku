import { BarChart } from '@/components/deck/charts';
import type { BarRow } from '@/components/deck/charts';
import {
    CountUp,
    Insight,
    Panel,
    SlideFrame,
    Tag,
} from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

const revenueStreams = [
    {
        model: 'Tilaajamalli',
        product: 'NI 360',
        detail: '15, 25 tai 55 € kuukaudessa. Toistuva, ennustettava tulo.',
        color: 'var(--segment-c)',
    },
    {
        model: 'Lisensointi',
        product: 'Komplete 26 ja Kontakt 8',
        detail: 'Kertaosto 99–1 949 €. Päivitykset 149–699 $ omistetun version mukaan.',
        color: 'var(--brand)',
    },
    {
        model: 'Tavaran myynti',
        product: 'Laitteet',
        detail: 'Koskettimistot, Maschine-rumpukoneet ja Traktor-DJ-ohjaimet.',
        color: 'var(--segment-d)',
    },
    {
        model: 'Freemium ja alusta',
        product: 'Ilmaistuotteet, NKS',
        detail: '21 ilmaistuotetta tuo sisään. Kumppanien kirjastot myydään NI:n kaupassa.',
        color: 'var(--segment-a)',
    },
];

export function Ansainta() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Ansaintalogiikka: neljä rahavirtaa"
            lead={
                <>
                    <Tag kind="teoria" className="mr-3 align-middle" />
                    Hinta on markkinointimixin ainoa osa, joka tuo yritykseen
                    tuloja. Kaikki muut kilpailukeinot aiheuttavat kustannuksia.
                </>
            }
            className="flex flex-col"
        >
            <div className="grid grid-cols-4 gap-6">
                {revenueStreams.map((stream, index) => (
                    <Step
                        key={stream.model}
                        at={index + 1}
                        from="down"
                        className="flex h-full flex-col items-center"
                    >
                        <Panel
                            accent={stream.color}
                            className="w-full flex-1 py-6"
                        >
                            <p
                                className="text-[21px] font-semibold tracking-wider uppercase"
                                style={{ color: stream.color }}
                            >
                                {stream.model}
                            </p>
                            <h3 className="mt-1 text-[30px] leading-tight font-semibold">
                                {stream.product}
                            </h3>
                            <p className="mt-3 text-[22px] leading-snug text-pretty text-muted-foreground">
                                {stream.detail}
                            </p>
                        </Panel>
                        <span
                            aria-hidden
                            className="block h-16 w-[4px] animate-deck-flow-y"
                            style={{
                                backgroundImage: `repeating-linear-gradient(180deg, ${stream.color} 0 14px, transparent 14px 28px)`,
                                backgroundSize: '100% 28px',
                            }}
                        />
                    </Step>
                ))}
            </div>

            <div
                className={cn(
                    'rounded-3xl border border-white/15 bg-gradient-to-r from-segment-c/25 via-brand/25 to-segment-a/25 px-8 py-5 text-center transition-all duration-700',
                    step >= 1 ? 'opacity-100' : 'opacity-30',
                )}
            >
                <p className="text-[32px] font-semibold">
                    Native Instrumentsin tulot
                </p>
            </div>

            <Step at={4} className="mt-6">
                <Insight>
                    Tilaus tasaa kassavirtaa, mutta se kilpailee NI:n omien
                    kertaostojen kanssa. Siksi 360 on hinnoiteltu niin, ettei se
                    syö Kompleten myyntiä.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

const tiers = [
    { name: 'Essentials', price: 15, badge: null, color: '#ff7a59' },
    { name: 'Plus', price: 25, badge: 'Suosituin', color: 'var(--segment-c)' },
    { name: 'Pro', price: 55, badge: 'Paras arvo', color: 'var(--segment-a)' },
];

const strategyGroups = [
    {
        at: 1,
        items: [
            {
                term: 'Versiointi',
                text: 'kolme tasoa, joista keskimmäinen on merkitty suosituimmaksi',
            },
            {
                term: 'Nippuhinnoittelu',
                text: 'yli 150 tuotetta yhdellä hinnalla',
            },
        ],
    },
    {
        at: 2,
        items: [
            {
                term: 'Hintaporrastus',
                text: 'opiskelijoille −50 %; vuositilaus kymmenen kuukauden hinnalla; päivityshinta omistetun version mukaan',
            },
            {
                term: 'Tutustumishinnat',
                text: '14 päivää ilmaiseksi; Massive XL aluksi 99 €, sitten 199 €',
            },
            {
                term: 'Psykologinen hinnoittelu',
                text: 'kertaostoissa 99, 549, 1 249 ja 1 949 €; tilauksessa tasaluvut',
            },
        ],
    },
];

const competitorPrices: BarRow[] = [
    { label: 'Musio', valueLabel: '15 $', fraction: 15 / 55 },
    {
        label: 'EastWest ComposerCloud+',
        valueLabel: '19,99 $',
        fraction: 20 / 55,
    },
    {
        label: 'Slate Digital Complete Access',
        valueLabel: '19,99 $',
        fraction: 20 / 55,
    },
    {
        label: 'Waves Creative Access Ultimate',
        valueLabel: '24,99 $',
        fraction: 25 / 55,
    },
    { label: 'Plugin Alliance PRO', valueLabel: '29,99 $', fraction: 30 / 55 },
    {
        label: 'NI 360 Pro',
        valueLabel: '55 €',
        fraction: 1,
        color: 'var(--brand)',
        highlight: true,
    },
];

export function Strategiat() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Hinta: ansaintalogiikka, strategiat ja premium"
            className="relative"
        >
            <div
                className={cn(
                    'absolute inset-0 grid grid-cols-[560px_1fr] gap-14 transition-all duration-700',
                    step >= 3
                        ? 'pointer-events-none -translate-x-10 opacity-0 blur-sm'
                        : 'opacity-100',
                )}
            >
                <div className="flex flex-col">
                    <div className="flex flex-1 items-end justify-center gap-7 border-b-2 border-white/25 px-4">
                        {tiers.map((tier, index) => (
                            <div
                                key={tier.name}
                                className="flex w-36 flex-col items-center"
                            >
                                {tier.badge && (
                                    <span
                                        className={cn(
                                            'mb-2 rounded-full px-3 py-0.5 text-[17px] font-semibold text-black transition-opacity duration-700',
                                            step >= 1
                                                ? 'opacity-100'
                                                : 'opacity-0',
                                        )}
                                        style={{ background: tier.color }}
                                    >
                                        {tier.badge}
                                    </span>
                                )}
                                <p className="text-[40px] font-semibold tabular-nums">
                                    <CountUp value={tier.price} suffix=" €" />
                                </p>
                                <div
                                    className="w-full rounded-t-2xl transition-[height] duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                                    style={{
                                        height: `${(tier.price / 55) * 330}px`,
                                        background: `linear-gradient(to top, transparent, ${tier.color})`,
                                        transitionDelay: `${index * 150}ms`,
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center gap-7 px-4 pt-3">
                        {tiers.map((tier) => (
                            <p
                                key={tier.name}
                                className="w-36 text-center text-[24px] font-medium"
                            >
                                {tier.name}
                            </p>
                        ))}
                    </div>
                    <p className="mt-2 text-center text-[20px] text-muted-foreground">
                        NI 360 -tasojen kuukausihinnat
                    </p>
                </div>

                <div className="flex flex-col gap-6">
                    <div className="rounded-2xl border border-white/12 bg-white/[0.055] px-6 py-4">
                        <p className="text-[20px] font-semibold tracking-widest text-segment-c uppercase">
                            Ansaintalogiikka
                        </p>
                        <p className="mt-1 text-[25px] leading-snug text-pretty">
                            Tilaus (NI 360), kertalisenssit (Komplete, Kontakt),
                            laitteet sekä ilmaistuotteet, jotka tuovat uusia
                            asiakkaita.
                        </p>
                    </div>
                    {strategyGroups.map((group) => (
                        <Step
                            key={group.at}
                            at={group.at}
                            from="left"
                            className="flex flex-col gap-4"
                        >
                            {group.items.map((item) => (
                                <p
                                    key={item.term}
                                    className="border-l-[6px] border-segment-c py-0.5 pl-5 text-[27px] leading-snug text-pretty"
                                >
                                    <strong className="text-segment-c">
                                        {item.term}:
                                    </strong>{' '}
                                    {item.text}
                                </p>
                            ))}
                        </Step>
                    ))}
                </div>
            </div>

            <div
                className={cn(
                    'absolute inset-0 flex flex-col gap-7 transition-all duration-700',
                    step >= 3
                        ? 'opacity-100'
                        : 'pointer-events-none translate-x-10 opacity-0 blur-sm',
                )}
            >
                <p className="text-[30px] leading-snug text-pretty">
                    <strong className="text-segment-c">
                        Arvo- ja imagoperusteinen premium:
                    </strong>{' '}
                    Pro maksaa selvästi enemmän kuin kilpailevat tilaukset.
                    Hinta nojaa Kontaktin asemaan, ei kustannuksiin.
                </p>
                <BarChart rows={competitorPrices} at={3} />
                <p className="text-[19px] text-muted-foreground">
                    Kuukausihinnat kuukausilaskutuksella. Kilpailijoiden hinnat
                    dollareina, NI:n hinta euroina.
                </p>
            </div>
        </SlideFrame>
    );
}

const campaigns = [
    {
        at: 1,
        when: 'Kesä 2025',
        name: 'Summer of Sound',
        text: 'Kesän alennusmyynti: Symphony Series 99 $ (−90 %).',
    },
    {
        at: 1,
        when: 'Marraskuu 2025',
        name: 'Black Friday',
        text: '−50 % Komplete 15. NI 360 vuodeksi yhdeksän kuukauden hinnalla.',
    },
    {
        at: 1,
        when: 'Joulukuu 2025',
        name: 'Joulukampanja',
        text: 'Ilmaislahjoja ja ostoskorin mukaan kasvava alennus 10–30 %.',
    },
    {
        at: 2,
        when: 'Kesä 2026',
        name: 'Summer Sale',
        text: 'Enää −30 % valikoimasta. Yhtiö oli maksukyvyttömyysmenettelyssä.',
        tone: 'bad',
    },
    {
        at: 2,
        when: 'Joulukuu 2026',
        name: 'Cyber Sale',
        text: 'Komplete 26 Standard 549 € → 274,50 €. Kontakt 8 puoleen hintaan.',
    },
];

const otherTactics = [
    'E-kuponki tuotteen rekisteröinnistä, voimassa kuusi kuukautta',
    'Hintasuoja: erotus takaisin, jos ale alkaa 14 päivän sisällä',
    'Laite ja ohjelmisto samassa paketissa',
    'Pron hinta nousi julkaisun 50:stä 55 euroon; korotuksista on ilmoitettava 30 päivää etukäteen',
];

export function Operointi() {
    return (
        <SlideFrame
            title="Hinnalla operointi: vuosi täynnä kampanjoita"
            className="flex flex-col gap-6"
        >
            <div className="grid grid-cols-5 gap-4">
                {campaigns.map((campaign, index) => (
                    <Step
                        key={campaign.name}
                        at={campaign.at}
                        from="up"
                        delay={(campaign.at === 1 ? index : index - 3) * 180}
                    >
                        <Panel
                            accent={
                                campaign.tone === 'bad'
                                    ? '#f87171'
                                    : 'var(--segment-c)'
                            }
                            className="h-full px-6 py-6"
                        >
                            <p className="text-[20px] font-semibold tracking-wider text-muted-foreground uppercase">
                                {campaign.when}
                            </p>
                            <h3 className="mt-1 text-[29px] leading-tight font-semibold">
                                {campaign.name}
                            </h3>
                            <p className="mt-3 text-[22px] leading-snug text-pretty">
                                {campaign.text}
                            </p>
                        </Panel>
                    </Step>
                ))}
            </div>

            <Step at={3}>
                <p className="mb-3 text-[21px] font-semibold tracking-widest text-muted-foreground uppercase">
                    Arjen muita keinoja
                </p>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5">
                    {otherTactics.map((tactic) => (
                        <li
                            key={tactic}
                            className="flex items-start gap-3 text-[25px] leading-snug"
                        >
                            <span className="mt-3 size-2.5 shrink-0 rounded-full bg-segment-c" />
                            {tactic}
                        </li>
                    ))}
                </ul>
            </Step>

            <Step at={4} className="mt-auto">
                <Insight>
                    Kurssimateriaalin varoitus toteutuu: asiakkaat on opetettu
                    ostamaan vain alennuksesta. Foorumeilla ostajat kertovat
                    odottavansa seuraavaa puolen hinnan kampanjaa.
                </Insight>
            </Step>
        </SlideFrame>
    );
}
