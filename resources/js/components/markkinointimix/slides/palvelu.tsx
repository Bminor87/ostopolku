import { TriangleAlert } from 'lucide-react';
import { StarRating } from '@/components/deck/charts';
import {
    Connector,
    CountUp,
    Insight,
    MarkedList,
    Panel,
    Shot,
    SlideFrame,
    Tag,
} from '@/components/deck/slide-kit';
import type { MarkedItem } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

const image = (name: string) => `/images/markkinointimix/${name}.webp`;

const environment: MarkedItem[] = [
    {
        kind: 'plus',
        text: 'Yhtenäinen, rauhallinen ilme: sisältö on pääosassa',
    },
    {
        kind: 'plus',
        text: 'Tasot voi vertailla yhdellä silmäyksellä',
    },
    {
        kind: 'plus',
        text: 'Saavutettavuus: apuohjelma lukee ohjaimen toiminnot ääneen näkövammaiselle',
    },
    {
        kind: 'minus',
        text: 'Ei fyysistä ympäristöä: ei omia myymälöitä eikä esittelytiloja',
    },
    {
        kind: 'minus',
        text: 'Native Access toimii vain verkossa ja kirjautuneena',
    },
];

export function Ymparisto() {
    return (
        <SlideFrame
            title="Palveluympäristö on kokonaan digitaalinen"
            lead={
                <>
                    <Tag kind="teoria" className="mr-3 align-middle" />
                    Palveluympäristö on kaikki, mitä asiakas näkee asioidessaan.
                    Puitteet voivat olla fyysiset tai sähköiset.
                </>
            }
            className="grid grid-cols-[1fr_1fr_500px] grid-rows-[auto_1fr] gap-x-6 gap-y-5"
        >
            <Step at={0} from="none" className="flex min-h-0 flex-col">
                <Shot
                    src={image('ni-360-tasot')}
                    alt="NI 360 -tilaussivun tasovertailu"
                    number={12}
                    caption="”Myymälä”: tilaussivun tasovertailu"
                    refs="ni-360"
                    address="native-instruments.com/pages/360-subscription"
                />
            </Step>
            <Step at={1} from="scale" className="flex min-h-0 flex-col">
                <Shot
                    src={image('native-access')}
                    alt="Native Access -sovelluksen esittelysivu"
                    number={13}
                    caption="”Varasto ja tiski”: Native Access -sovellus"
                    refs="ni-native-access"
                    address="native-instruments.com/pages/native-access"
                />
            </Step>
            <Step at={2} from="left">
                <h3 className="mb-4 text-[28px] font-semibold">
                    Miten asiakas on huomioitu?
                </h3>
                <MarkedList
                    items={environment}
                    at={2}
                    className="gap-3"
                    textClassName="text-[23px]"
                />
            </Step>
            <Step at={2} delay={500} className="col-span-3 self-end">
                <Insight>
                    Kun kivijalkaa ei ole, sovellus on myymälä, varasto ja tiski
                    yhtä aikaa. Jos se ei toimi, koko palveluympäristö on
                    kiinni.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

const cuts = [
    { year: '2019', text: 'noin 100 työntekijää, viidennes henkilöstöstä' },
    { year: '2023', text: 'silloinen emoyhtiö vähensi 8 % koko konsernista' },
    {
        year: '2026',
        text: 'raporttien mukaan noin 100, myös koko asiakastuki; toimitusjohtaja ja tuotejohtaja lähtivät',
    },
];

export function Henkilosto() {
    const step = useDeckStep();
    const edge = (visible: boolean) => ({
        strokeDashoffset: visible ? 0 : 1,
        transition: 'stroke-dashoffset 1.1s cubic-bezier(0.65, 0, 0.35, 1)',
    });

    return (
        <SlideFrame
            title="Ihmiset: kilpailuetu, jota on juuri karsittu"
            className="grid grid-cols-[700px_1fr] gap-12"
        >
            <svg
                viewBox="0 0 700 670"
                className="h-[670px] w-[700px] overflow-visible"
                aria-hidden
            >
                <path
                    d="M350 90 L110 520"
                    stroke="var(--brand)"
                    strokeWidth={6}
                    pathLength={1}
                    strokeDasharray={1}
                    style={edge(step >= 1)}
                />
                <path
                    d="M350 90 L590 520"
                    stroke="var(--segment-d)"
                    strokeWidth={6}
                    pathLength={1}
                    strokeDasharray={1}
                    style={{ ...edge(step >= 1), transitionDelay: '0.3s' }}
                />
                <path
                    d="M110 520 L590 520"
                    stroke={step >= 3 ? '#f87171' : 'var(--segment-c)'}
                    strokeWidth={6}
                    pathLength={1}
                    strokeDasharray={step >= 3 ? '0.03 0.03' : 1}
                    style={{ ...edge(step >= 1), transitionDelay: '0.6s' }}
                />
                {[
                    { x: 350, y: 70, label: 'Yritys' },
                    { x: 110, y: 540, label: 'Henkilöstö' },
                    { x: 590, y: 540, label: 'Asiakkaat' },
                ].map((node) => (
                    <g key={node.label}>
                        <rect
                            x={node.x - 105}
                            y={node.y - 34}
                            width={210}
                            height={68}
                            rx={18}
                            fill="oklch(0.2 0.02 285)"
                            stroke="white"
                            strokeOpacity={0.35}
                            strokeWidth={2}
                        />
                        <text
                            x={node.x}
                            y={node.y + 10}
                            textAnchor="middle"
                            fontSize={30}
                            fontWeight={600}
                            fill="currentColor"
                        >
                            {node.label}
                        </text>
                    </g>
                ))}
                <g
                    fontSize={23}
                    fontWeight={600}
                    style={{
                        opacity: step >= 1 ? 1 : 0,
                        transition: 'opacity 0.8s ease 0.8s',
                    }}
                >
                    <text x={205} y={285} textAnchor="end" fill="var(--brand)">
                        Sisäinen markkinointi
                    </text>
                    <text
                        x={205}
                        y={315}
                        textAnchor="end"
                        fill="currentColor"
                        fontWeight={400}
                    >
                        mahdollistaa lupaukset
                    </text>
                    <text x={495} y={285} fill="var(--segment-d)">
                        Ulkoinen markkinointi
                    </text>
                    <text x={495} y={315} fill="currentColor" fontWeight={400}>
                        antaa lupaukset
                    </text>
                    <text
                        x={350}
                        y={618}
                        textAnchor="middle"
                        fill={step >= 3 ? '#f87171' : 'var(--segment-c)'}
                    >
                        Vuorovaikutusmarkkinointi
                    </text>
                    <text
                        x={350}
                        y={648}
                        textAnchor="middle"
                        fill="currentColor"
                        fontWeight={400}
                    >
                        {step >= 3
                            ? 'lunastaa lupaukset, jos on kuka lunastaa'
                            : 'lunastaa lupaukset'}
                    </text>
                </g>
            </svg>

            <div className="flex flex-col gap-6">
                <div>
                    <Tag kind="teoria" />
                    <p className="mt-3 text-[26px] leading-snug text-pretty">
                        Palvelussa lupaukset annetaan ulkoisella
                        markkinoinnilla, mutta ne lunastetaan asiakkaan ja
                        henkilöstön kohtaamisissa. Siksi sisäinen markkinointi
                        on saatava kuntoon ensin.
                    </p>
                </div>

                <Step at={2} from="left">
                    <Panel accent="var(--brand)" className="py-5">
                        <h3 className="text-[26px] font-semibold">
                            NI:n kilpailuetu on osaamisessa
                        </h3>
                        <p className="mt-2 text-[24px] leading-snug text-pretty">
                            Äänisuunnittelijat, signaalinkäsittelyn kehittäjät
                            ja tuotespesialistit tekevät soittimista vaikeasti
                            kopioitavia.
                        </p>
                    </Panel>
                </Step>

                <Step at={3} from="left">
                    <Panel accent="#f87171" className="py-5">
                        <h3 className="text-[26px] font-semibold">
                            Kolme irtisanomiskierrosta seitsemässä vuodessa
                        </h3>
                        <ul className="mt-3 flex flex-col gap-2">
                            {cuts.map((cut) => (
                                <li
                                    key={cut.year}
                                    className="flex items-baseline gap-4 text-[23px] leading-snug"
                                >
                                    <span className="w-16 shrink-0 text-[26px] font-semibold text-red-400 tabular-nums">
                                        {cut.year}
                                    </span>
                                    {cut.text}
                                </li>
                            ))}
                        </ul>
                    </Panel>
                </Step>
            </div>
        </SlideFrame>
    );
}

const internalMarketing = [
    {
        title: 'Tiedotus',
        color: 'var(--brand)',
        fact: 'Toimitusjohtaja kiitti henkilöstöä julkisessa kirjeessä kesken maksukyvyttömyyden.',
        guess: 'Arjessa tieto kulkee intranetissä, pikaviestimissä ja koko talon kokouksissa. Kriisissä osa kuultiin ensin mediasta.',
    },
    {
        title: 'Koulutus',
        color: 'var(--segment-d)',
        fact: 'Vuonna 2020 kaikille tuli pakollinen koulutus tiedostamattomista ennakkoluuloista.',
        guess: 'Jokaisesta julkaisusta on tuotekoulutus. inMusicin keskitetyssä tuessa NI-osaaminen pitää rakentaa uudelleen.',
    },
    {
        title: 'Kannustus',
        color: 'var(--segment-c)',
        fact: 'Etuina ilmaiset ohjelmistot ja alennetut laitteet; inMusicilla lisäksi terveys-, hyvinvointi- ja eläke-etuja.',
        guess: 'Palkka ei ole alan kärkeä. Motivaatio syntyy musiikista ja omista tuotteista.',
    },
    {
        title: 'Yhteishenki ja hyvinvointi',
        color: 'var(--segment-b)',
        fact: 'Arvoissa korostuvat yhtenäisyys, monimuotoisuus ja osallisuus.',
        guess: 'Toistuva epävarmuus heikentää työhyvinvointia, ja se näkyy asiakkaalle hitaampana palveluna.',
    },
];

export function Sisainen() {
    return (
        <SlideFrame
            title="Sisäinen markkinointi: neljä keinoa ja niiden tila"
            lead="Kun henkilöstö tietää, osaa, tahtoo ja viihtyy, syntyy hyvää palvelua ja tyytyväisiä asiakkaita."
            className="grid grid-cols-2 grid-rows-2 gap-5"
        >
            {internalMarketing.map((item, index) => (
                <Step key={item.title} at={index + 1} from="scale">
                    <Panel accent={item.color} className="h-full px-7 py-5">
                        <h3
                            className="text-[28px] font-semibold"
                            style={{ color: item.color }}
                        >
                            {item.title}
                        </h3>
                        <p className="mt-2 text-[24px] leading-snug text-pretty">
                            <span className="font-semibold">Tiedetään: </span>
                            {item.fact}
                        </p>
                        <p className="mt-2 rounded-xl border border-dashed border-segment-b/60 bg-segment-b/10 px-4 py-2 text-[24px] leading-snug text-pretty">
                            <span className="font-semibold text-segment-b">
                                Oma arvio:{' '}
                            </span>
                            {item.guess}
                        </p>
                    </Panel>
                </Step>
            ))}
        </SlideFrame>
    );
}

const promises = [
    {
        promise: 'Peru, päivitä tai vaihda tasoa milloin vain',
        reality: 'Pitää: muutokset tehdään itse tilausportaalissa',
        kind: 'plus' as const,
    },
    {
        promise: 'Projektisi pysyvät aina tallessa',
        reality: 'Ristiriita: usein kysytyissä ratkaisua vasta kehitetään',
        kind: 'partial' as const,
    },
    {
        promise: 'Tuki vastaa mahdollisimman pian',
        reality: 'Ei vasteaikaa: 24 tunnista on tultu jopa kahteen viikkoon',
        kind: 'minus' as const,
    },
];

export function Palvelulupaus() {
    return (
        <SlideFrame
            title="Palvelulupaus: mitä NI lupaa, ja mitä sen pitäisi luvata?"
            className="grid grid-cols-[1fr_640px] gap-10"
        >
            <div className="flex flex-col gap-5">
                <div>
                    <Tag kind="teoria" />
                    <p className="mt-3 text-[25px] leading-snug text-pretty">
                        Arvolupaus kertoo, miksi yritys kannattaa valita.{' '}
                        <strong>Palvelulupaus</strong> kertoo, millaista
                        palvelua ja laatua asiakas voi odottaa.
                    </p>
                </div>

                <Step at={1} className="flex flex-col gap-3">
                    {promises.map((item) => (
                        <div
                            key={item.promise}
                            className="grid grid-cols-[1fr_1.15fr] items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-3"
                        >
                            <p className="text-[23px] leading-snug font-medium">
                                {item.promise}
                            </p>
                            <MarkedList
                                items={[
                                    { kind: item.kind, text: item.reality },
                                ]}
                                at={1}
                                textClassName="text-[21px]"
                            />
                        </div>
                    ))}
                </Step>

                <Step at={3}>
                    <div className="rounded-3xl border-2 border-brand bg-brand/10 px-7 py-5">
                        <Tag kind="arvio">Oma ehdotus palvelulupaukseksi</Tag>
                        <p className="mt-3 text-[32px] leading-tight font-semibold text-balance">
                            ”Soundisi toimii aina. Ja jos ei toimi, ihminen
                            vastaa sinulle 24 tunnissa.”
                        </p>
                        <p className="mt-3 text-[22px] leading-snug text-pretty text-muted-foreground">
                            Henkilöstö voi lunastaa sen, jos tuella on valtuudet
                            ratkaista asia heti, tukitiimi on mukana
                            tuotejulkaisuissa ja vasteajat ovat julkisia.
                        </p>
                    </div>
                </Step>
            </div>

            <Step at={2} from="left" className="flex min-h-0 flex-col gap-4">
                <Shot
                    src={image('ni-tuki')}
                    alt="Native Instrumentsin tukisivu"
                    number={14}
                    caption="Tukisivun kolme kanavaa: tekoälychat, tietopankki ja yhteisö"
                    refs="ni-support-home"
                    address="support.native-instruments.com"
                />
                <div className="flex items-center gap-2 text-[21px] font-medium">
                    <span className="rounded-xl bg-white/10 px-3 py-2">
                        Tekoälychat 24/7
                    </span>
                    <Connector className="min-w-4" />
                    <span className="rounded-xl bg-white/10 px-3 py-2">
                        Tukipyyntö
                    </span>
                    <Connector className="min-w-4" />
                    <span className="rounded-xl bg-white/10 px-3 py-2">
                        Asiantuntija
                    </span>
                </div>
                <p className="text-[20px] text-muted-foreground">
                    Puhelinpalvelua ei ole. Foorumilla vastaavat NI:n
                    työntekijät ja vapaaehtoiset moderaattorit.
                </p>
            </Step>
        </SlideFrame>
    );
}

const stages = [
    'Löytää ja vertaa',
    'Aloittaa kokeilun',
    'Asentaa',
    'Tekee musiikkia',
    'Maksaa tai vaihtaa tasoa',
    'Peruu tai jatkaa',
];

const lanes = [
    {
        at: 1,
        name: 'Asiakkaan toiminta',
        color: 'var(--brand)',
        cells: [
            'Näkee mainoksen tai videon ja vertaa kolmea tasoa',
            'Luo NI-tilin ja antaa maksutiedot',
            'Lataa Native Accessin ja jopa teratavun sisältöä',
            'Käyttää soittimia omassa ohjelmassaan, myös ilman verkkoa',
            'Maksaa kortilla tai PayPalilla kuukausittain tai vuosittain',
            'Peruu tilausportaalissa; käyttö jatkuu kauden loppuun',
        ],
    },
    {
        at: 2,
        name: 'Näkyvä palvelu',
        color: 'var(--segment-d)',
        cells: [
            'Tilaussivu, tasokortit ja usein kysytyt',
            '14 päivää ilmaiseksi; muistutus 8 päivää ennen veloitusta',
            'Native Access lataa, aktivoi ja päivittää',
            'Uudet tuotteet mukaan puoli vuotta julkaisun jälkeen',
            'Päivitys heti, alempi taso kauden vaihtuessa',
            'Soittimet lakkaavat toimimasta, omat säädöt säilyvät',
        ],
    },
    {
        at: 3,
        name: 'Näkymätön toiminta',
        color: 'var(--segment-a)',
        cells: [
            'Mainonnan kohdennus',
            'Tilin ja maksun käsittely',
            'Lisenssi- ja latauspalvelimet',
            'Lisenssin tarkistus verkossa kerran kuussa',
            'Automaattinen uusinta',
            'Lisenssien sulkeminen',
        ],
    },
    {
        at: 3,
        name: 'Vuorovaikutus ja tuki',
        color: 'var(--segment-c)',
        cells: [
            'Some ja yhteisö',
            'Tekoälychat',
            'Tietopankki ja foorumi',
            'Palautelinkki Native Accessissa, ideataulut',
            'Tukipyyntö laskutuksesta',
            'Tukipyyntö, foorumi',
        ],
    },
];

const painPoints = [2, 4];

export function Prosessi() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Palveluprosessi: tilaajan polku ja mitä sen takana tapahtuu"
            className="flex flex-col gap-3"
        >
            <div className="grid grid-cols-[170px_repeat(6,1fr)] gap-2.5">
                <span />
                {stages.map((stage, index) => (
                    <div
                        key={stage}
                        className={cn(
                            'relative rounded-xl px-3 py-2 text-center text-[21px] leading-tight font-semibold transition-colors duration-700',
                            step >= 4 && painPoints.includes(index)
                                ? 'bg-red-400/30 text-red-200'
                                : 'bg-white/10',
                        )}
                    >
                        <span className="mr-1.5 text-muted-foreground tabular-nums">
                            {index + 1}
                        </span>
                        {stage}
                        {painPoints.includes(index) && (
                            <TriangleAlert
                                className={cn(
                                    'absolute -top-4 -right-2 size-8 text-red-400 transition-all duration-500',
                                    step >= 4
                                        ? 'scale-100 opacity-100'
                                        : 'scale-0 opacity-0',
                                )}
                            />
                        )}
                    </div>
                ))}

                {lanes.map((lane, laneIndex) => (
                    <div key={lane.name} className="contents">
                        <div
                            className={cn(
                                'flex items-center border-l-[6px] pl-3 text-[20px] leading-tight font-semibold transition-all duration-700',
                                step >= lane.at ? 'opacity-100' : 'opacity-0',
                                laneIndex === 2 &&
                                    'mt-2 border-t border-dashed border-t-white/30 pt-2',
                            )}
                            style={{
                                borderLeftColor: lane.color,
                                color: lane.color,
                            }}
                        >
                            {lane.name}
                        </div>
                        {lane.cells.map((cell, index) => (
                            <div
                                key={`${lane.name}-${index}`}
                                className={cn(
                                    'rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[20px] leading-snug transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                                    step >= lane.at
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-5 opacity-0',
                                    laneIndex === 2 && 'mt-2',
                                )}
                                style={{
                                    transitionDelay:
                                        step >= lane.at
                                            ? `${index * 90 + (laneIndex === 3 ? 250 : 0)}ms`
                                            : '0ms',
                                }}
                            >
                                {cell}
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <p
                className={cn(
                    'text-[19px] text-muted-foreground transition-opacity duration-700',
                    step >= 3 ? 'opacity-100' : 'opacity-0',
                )}
            >
                Katkoviiva on näkyvyyden raja: sen alapuolista toimintaa asiakas
                ei näe.
            </p>

            <Step at={4} className="mt-auto">
                <Insight>
                    Polku katkeaa useimmin kohdissa 3 ja 5. Asennus ja laskutus
                    ovat juuri ne vaiheet, joissa asiakas tarvitsisi ihmistä,
                    mutta vastassa on tekoälychat.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

const complaints: MarkedItem[] = [
    { kind: 'minus', text: 'Tuki on hidas tai pelkän tekoälyn varassa' },
    { kind: 'minus', text: 'Lataus, asennus tai aktivointi epäonnistuu' },
    { kind: 'minus', text: 'Laskutus- ja hyvitysongelmat' },
    { kind: 'plus', text: 'Soittimien äänenlaatu' },
    { kind: 'plus', text: 'Nopea ratkaisu silloin, kun ihminen vastaa' },
];

export function ProsessiArvio() {
    return (
        <SlideFrame
            title="Miten asiakkaat arvioivat palveluprosessia?"
            className="grid grid-cols-[520px_1fr] gap-12"
        >
            <div className="flex flex-col gap-4">
                <p className="text-[150px] leading-none font-semibold text-brand">
                    <CountUp value={1.9} decimals={1} duration={1800} />
                    <span className="text-[60px] text-muted-foreground">
                        {' '}
                        / 5
                    </span>
                </p>
                <StarRating score={1.9} size={72} duration={1800} />
                <p className="text-[24px] leading-snug text-pretty text-muted-foreground">
                    Trustpilot 6.12.2026: 489 arvostelua, joista 75 % yhden
                    tähden. NI ei ole vastannut kielteisiin arvioihin.
                </p>
                <Step at={2}>
                    <Panel className="py-5">
                        <p className="text-[23px] leading-snug text-pretty">
                            Foorumilla on{' '}
                            <strong className="text-segment-c">
                                20 592 vastattua kysymystä
                            </strong>
                            . Yhteisö paikkaa tukea, mutta pelkästään Native
                            Accessista on yli 5 000 keskustelua.
                        </p>
                    </Panel>
                </Step>
            </div>

            <div className="flex flex-col gap-6">
                <Step at={1} from="left">
                    <h3 className="mb-4 text-[28px] font-semibold">
                        Mistä asiakkaat kirjoittavat?
                    </h3>
                    <MarkedList items={complaints} at={1} />
                </Step>

                <Step at={3} className="mt-auto flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-[23px] font-medium">
                        <span className="flex-1 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-center">
                            Odotus: ideasta valmiiseen vaivatta
                        </span>
                        <Connector className="max-w-12" color="#f87171" />
                        <span className="flex-1 rounded-2xl border border-red-400/50 bg-red-400/15 px-4 py-3 text-center">
                            Kokemus: asennus takkuaa, tuki ei vastaa
                        </span>
                    </div>
                    <Insight>
                        Laatu on odotusten ja kokemusten erotus. Kuilu ei synny
                        tuotteessa vaan palvelun tuottamisessa. Arviot ovat
                        tosin itse valikoituneita: tyytyväinen harvoin
                        kirjoittaa.
                    </Insight>
                </Step>
            </div>
        </SlideFrame>
    );
}
