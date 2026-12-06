import {
    CountUp,
    Insight,
    Mark,
    Panel,
    SlideFrame,
    Tag,
} from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

type TimelineEvent = { at: number; when: string; text: string; tone?: 'bad' };

const timeline: TimelineEvent[] = [
    { at: 1, when: '5/2024', text: 'NI 360 -tilaus esitellään' },
    {
        at: 1,
        when: '1/2026',
        text: 'Alustava maksukyvyttömyysmenettely',
        tone: 'bad',
    },
    {
        at: 1,
        when: '5/2026',
        text: 'inMusic (Akai, Moog, Numark) sopii NI:n ostosta',
    },
    {
        at: 2,
        when: '7/2026',
        text: 'Kauppa voimaan. iZotope myydään Boris FX:lle, Plugin Alliance ja Brainworx palaavat perustajalleen',
    },
    {
        at: 2,
        when: '8/2026',
        text: 'Britannian toimisto suljetaan, johto vaihtuu; raporttien mukaan noin 100 irtisanottua',
        tone: 'bad',
    },
];

export function Yritys() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Native Instruments: 30 vuotta ja yksi myrskyisä vuosi"
            lead="Berliiniläinen musiikkiohjelmistojen ja -laitteiden valmistaja, jonka missio on innostaa ja auttaa tekijöitä ilmaisemaan itseään äänellä."
            className="flex flex-col gap-8"
        >
            <div className="grid grid-cols-3 gap-6">
                {[
                    {
                        value: 30,
                        suffix: ' v.',
                        label: 'kotipaikkana Berliini (NI:n mukaan)',
                    },
                    {
                        value: 25,
                        suffix: ' milj.',
                        label: 'rekisteröityä käyttäjää',
                    },
                    {
                        value: 1.5,
                        suffix: ' milj.',
                        decimals: 1,
                        label: 'tekijää käyttää tuotteita kuukausittain (NI:n mukaan)',
                    },
                ].map((stat) => (
                    <Panel key={stat.label} className="py-6">
                        <p className="text-[72px] leading-none font-semibold text-brand">
                            <CountUp
                                value={stat.value}
                                decimals={stat.decimals}
                                suffix={stat.suffix}
                            />
                        </p>
                        <p className="mt-2 text-[24px] text-muted-foreground">
                            {stat.label}
                        </p>
                    </Panel>
                ))}
            </div>

            <div className="relative grid grid-cols-5 gap-5 pt-8">
                <span
                    aria-hidden
                    className="absolute top-[14px] right-0 left-0 h-1 origin-left rounded-full bg-gradient-to-r from-brand via-segment-b to-segment-a transition-transform duration-[1600ms] ease-out"
                    style={{
                        transform: `scaleX(${step === 0 ? 0 : step === 1 ? 0.6 : 1})`,
                    }}
                />
                {timeline.map((event, index) => (
                    <Step
                        key={event.when}
                        at={event.at}
                        delay={(index % 3) * 220}
                        className="relative"
                    >
                        <span
                            className={cn(
                                'absolute -top-[30px] left-0 size-6 rounded-full border-4 border-black',
                                event.tone === 'bad'
                                    ? 'bg-red-400'
                                    : 'bg-brand',
                            )}
                        />
                        <p
                            className={cn(
                                'text-[30px] font-semibold',
                                event.tone === 'bad'
                                    ? 'text-red-400'
                                    : 'text-brand',
                            )}
                        >
                            {event.when}
                        </p>
                        <p className="mt-1 text-[23px] leading-snug text-pretty">
                            {event.text}
                        </p>
                    </Step>
                ))}
            </div>

            <Step at={3} className="mt-auto">
                <Insight label="Miksi tällä on väliä">
                    Analysoin markkinointimixiä yrityksessä, joka käy
                    parhaillaan läpi historiansa suurinta muutosta. Se näkyy
                    jokaisessa kilpailukeinossa.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

type AssortmentGroup = {
    at: number;
    title: string;
    accent: string;
    items: { count?: number; label: string; note?: string }[];
};

const assortment: AssortmentGroup[] = [
    {
        at: 1,
        title: 'Ohjelmistot',
        accent: 'var(--brand)',
        items: [
            { count: 6, label: 'Komplete 26 -pakettia' },
            {
                count: 722,
                label: 'soitinta',
                note: '162 omaa, 560 kumppanien',
            },
            { count: 35, label: 'efektiä' },
            { count: 351, label: 'ääni- ja laajennuspakettia' },
        ],
    },
    {
        at: 2,
        title: 'Laitteet',
        accent: 'var(--segment-d)',
        items: [
            { count: 7, label: 'Kontrol-koskettimistoa' },
            { count: 3, label: 'Maschine-rumpukonetta' },
            { count: 3, label: 'Traktor-DJ-ohjainta' },
        ],
    },
    {
        at: 3,
        title: 'Palvelut ja alusta',
        accent: 'var(--segment-a)',
        items: [
            { count: 3, label: 'NI 360 -tilaustasoa' },
            { label: 'Native Access: lataus ja lisenssit' },
            { label: 'NKS: yhteensopivuus laitteisiin' },
            { count: 21, label: 'ilmaistuotetta' },
        ],
    },
];

export function Tarjooma() {
    return (
        <SlideFrame
            title="Tarjooma: kapea lajitelma, syvä valikoima"
            lead={
                <>
                    <Tag kind="teoria" className="mr-3 align-middle" />
                    Lajitelma on kaikki yrityksen tuoteryhmät. Valikoima on
                    vaihtoehtojen määrä yhden tuoteryhmän sisällä.
                </>
            }
            className="flex flex-col gap-7"
        >
            <div className="grid grid-cols-3 gap-6">
                {assortment.map((group) => (
                    <Step key={group.title} at={group.at} from="up">
                        <Panel accent={group.accent} className="h-full">
                            <h3 className="text-[34px] font-semibold">
                                {group.title}
                            </h3>
                            <ul className="mt-5 flex flex-col gap-3.5">
                                {group.items.map((item) => (
                                    <li
                                        key={item.label}
                                        className="flex items-baseline gap-4 text-[27px] leading-tight"
                                    >
                                        <span
                                            className="w-[92px] shrink-0 text-right text-[40px] font-semibold"
                                            style={{ color: group.accent }}
                                        >
                                            {item.count !== undefined && (
                                                <CountUp
                                                    value={item.count}
                                                    at={group.at}
                                                />
                                            )}
                                        </span>
                                        <span>
                                            {item.label}
                                            {item.note && (
                                                <span className="block text-[21px] text-muted-foreground">
                                                    {item.note}
                                                </span>
                                            )}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </Panel>
                    </Step>
                ))}
            </div>

            <Step at={4} className="mt-auto">
                <Insight>
                    Tuoteryhmiä on vähän, mutta soittimia satoja. Useimmat
                    niistä ovat kumppanien tekemiä: NI myy ennen kaikkea
                    alustaa, jolle muut rakentavat.
                </Insight>
            </Step>

            <p className="text-[19px] text-muted-foreground">
                Lukumäärät: oma laskenta NI:n verkkokaupan tuotelistoista
                6.12.2026.
            </p>
        </SlideFrame>
    );
}

const layers = [
    {
        at: 1,
        radius: 120,
        color: 'var(--brand)',
        name: 'Ydinhyöty',
        text: 'Ammattitason soundi ideasta valmiiksi kappaleeksi ilman suurta kertainvestointia.',
    },
    {
        at: 2,
        radius: 215,
        color: 'var(--segment-b)',
        name: 'Perustuote (Pro)',
        text: 'Yli 150 pluginia, 120 soitinta, 24 000 loopia ja ääntä sekä täysi Kontakt 8.',
    },
    {
        at: 3,
        radius: 310,
        color: 'var(--segment-a)',
        name: 'Laajennettu tuote',
        text: '14 päivän ilmainen kokeilu, asennus kolmelle koneelle, uudet tuotteet mukaan puolen vuoden kuluttua julkaisusta, tuki ja yhteisö.',
    },
];

export function Tuote360() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="NI 360: tuotteen kolme kerrosta"
            className="grid grid-cols-[660px_1fr] items-center gap-16"
        >
            <svg
                viewBox="-330 -330 660 660"
                className="size-[640px] overflow-visible"
                aria-hidden
            >
                {[...layers].reverse().map((layer) => (
                    <circle
                        key={layer.name}
                        r={layer.radius}
                        fill={layer.color}
                        fillOpacity={0.16}
                        stroke={layer.color}
                        strokeWidth={4}
                        style={{
                            transformOrigin: 'center',
                            transformBox: 'view-box',
                            transform:
                                step >= layer.at ? 'scale(1)' : 'scale(0.2)',
                            opacity: step >= layer.at ? 1 : 0,
                            transition:
                                'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
                        }}
                    />
                ))}
                {layers.map((layer, index) => (
                    <text
                        key={layer.name}
                        y={index === 0 ? 8 : -layer.radius + 52}
                        textAnchor="middle"
                        fontSize={index === 0 ? 30 : 26}
                        fontWeight={600}
                        fill="currentColor"
                        style={{
                            opacity: step >= layer.at ? 1 : 0,
                            transition: 'opacity 0.6s ease 0.4s',
                        }}
                    >
                        {layer.name}
                    </text>
                ))}
            </svg>

            <div className="flex flex-col gap-5">
                {layers.map((layer) => (
                    <Step key={layer.name} at={layer.at} from="left">
                        <div
                            className="border-l-[6px] py-1 pl-6"
                            style={{ borderColor: layer.color }}
                        >
                            <p
                                className="text-[24px] font-semibold tracking-wider uppercase"
                                style={{ color: layer.color }}
                            >
                                {layer.name}
                            </p>
                            <p className="mt-1 text-[29px] leading-snug text-pretty">
                                {layer.text}
                            </p>
                        </div>
                    </Step>
                ))}

                <Step at={4}>
                    <Panel className="mt-3 flex items-start gap-5 border-red-400/40 bg-red-400/10 py-6">
                        <Mark kind="minus" className="mt-1" />
                        <p className="text-[27px] leading-snug text-pretty">
                            <strong>
                                Palvelun piirre: omistusoikeus ei siirry.
                            </strong>{' '}
                            Kun tilaus päättyy, soittimet lakkaavat toimimasta.
                            Sisältökin voi muuttua: iZotopen tuotteet poistuivat
                            uusilta tilaajilta 1.8.2026.
                        </p>
                    </Panel>
                </Step>
            </div>
        </SlideFrame>
    );
}

const competitors = [
    {
        name: 'NI 360 Pro',
        price: '55 €',
        content: '150+ pluginia, täysi Kontakt 8',
        ownership: 'Vuokra, mitään ei jää omaksi',
        own: true,
    },
    {
        name: 'EastWest ComposerCloud+',
        price: '19,99 $',
        content: '43 000+ soitinta',
        ownership: 'Vuokra',
    },
    {
        name: 'Slate Digital Complete Access',
        price: '19,99 $',
        content: '180+ pluginia',
        ownership: '2 pluginia omaksi vuodessa',
    },
    {
        name: 'Plugin Alliance PRO',
        price: '29,99 $',
        content: '200+ pluginia',
        ownership: '10 pluginia omaksi vuodessa',
    },
    {
        name: 'Musio',
        price: '15 $',
        content: '3 700+ soitinta',
        ownership: 'Vuokra, kokoelmia voi ostaa',
    },
];

export function Erottautuminen() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Mitä tarvetta 360 tyydyttää, ja miten se erottuu?"
            lead="Tarve: laaja ja ajan tasalla oleva soundivalikoima heti, ilman tuhansien eurojen kertaostoa."
            className="flex flex-col gap-5"
        >
            <div className="overflow-hidden rounded-3xl border border-white/12">
                <div className="grid grid-cols-[1.5fr_0.6fr_1.3fr_1.4fr] gap-6 bg-white/10 px-7 py-2.5 text-[19px] font-semibold tracking-wider text-muted-foreground uppercase">
                    <span>Tilauspalvelu</span>
                    <span>Hinta / kk</span>
                    <span>Sisältö</span>
                    <span>Omistus</span>
                </div>
                {competitors.map((row, index) => (
                    <div
                        key={row.name}
                        className={cn(
                            'grid grid-cols-[1.5fr_0.6fr_1.3fr_1.4fr] items-center gap-6 border-t border-white/10 px-7 py-2 text-[24px] transition-all duration-700',
                            row.own
                                ? 'bg-brand/15 font-semibold'
                                : step >= 1
                                  ? 'translate-y-0 opacity-100'
                                  : 'translate-y-4 opacity-0',
                        )}
                        style={{
                            transitionDelay:
                                step >= 1 ? `${index * 90}ms` : '0ms',
                        }}
                    >
                        <span>{row.name}</span>
                        <span className="tabular-nums">{row.price}</span>
                        <span>{row.content}</span>
                        <span
                            className={cn(
                                step >= 2 &&
                                    row.ownership.includes('omaksi') &&
                                    !row.own &&
                                    'text-segment-c',
                                step >= 2 && row.own && 'text-red-400',
                                'transition-colors duration-700',
                            )}
                        >
                            {row.ownership}
                        </span>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
                <Step at={2} from="right">
                    <Panel className="flex h-full items-start gap-5 py-5">
                        <Mark kind="plus" className="mt-1" />
                        <p className="text-[25px] leading-snug text-pretty">
                            <strong>Erottuu:</strong> Kontakt on arvioijien
                            mukaan alansa standardi, ja NKS liittää yli 2 000
                            soitinta ja efektiä NI:n laitteisiin.
                        </p>
                    </Panel>
                </Step>
                <Step at={2} from="left" delay={150}>
                    <Panel className="flex h-full items-start gap-5 py-5">
                        <Mark kind="minus" className="mt-1" />
                        <p className="text-[25px] leading-snug text-pretty">
                            <strong>Jää jälkeen:</strong> vertailun kallein,
                            eikä tilaajalle kerry mitään omaksi toisin kuin
                            Slate Digitalilla ja Plugin Alliancella.
                        </p>
                    </Panel>
                </Step>
            </div>

            <Step at={3}>
                <Insight label="Oma tulkinta">
                    Elinkaarella Kontakt ja Komplete ovat kypsiä tuotteita. NI
                    360 on vasta kasvuvaiheessa, ja sen pitää vielä todistaa
                    arvonsa.
                </Insight>
            </Step>
        </SlideFrame>
    );
}
