import {
    Mark,
    MarkedList,
    Panel,
    SlideFrame,
    Tag,
} from '@/components/deck/slide-kit';
import type { MarkedItem, MarkKind } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

const pillars: {
    title: string;
    color: string;
    items: MarkedItem[];
}[] = [
    {
        title: 'Ekologinen vastuu',
        color: 'var(--segment-c)',
        items: [
            {
                kind: 'plus',
                text: 'Ohjelmistot toimitetaan latauksina: ei pakkauksia eikä kuljetuksia',
            },
            {
                kind: 'plus',
                text: 'Lakisääteiset kierrätysohjeet sähkölaitteille',
            },
            {
                kind: 'minus',
                text: 'Ei vastuullisuusraporttia, ilmastotavoitetta eikä päästölukuja',
            },
            {
                kind: 'minus',
                text: 'Vanhojen laitteiden (esim. Maschine MK1) korjaus ja tuki lopetettu: toimivasta tulee sähköromua',
            },
        ],
    },
    {
        title: 'Sosiaalinen vastuu',
        color: 'var(--segment-b)',
        items: [
            {
                kind: 'plus',
                text: 'Puhepalaute näkövammaisille muusikoille',
            },
            {
                kind: 'plus',
                text: 'Opiskelijoille ja opettajille −50 %',
            },
            {
                kind: 'plus',
                text: '2020–2021: 100 000 € monimuotoisuustyöhön; 50 000 $ kansalaisoikeusjärjestölle, 30 000 $ tyttöjen musiikkikoulutukseen',
            },
            {
                kind: 'plus',
                text: 'Tekoälyn opetusaineisto lisensoidaan tekijöiden luvalla',
            },
            {
                kind: 'minus',
                text: '2020: entiset työntekijät kertoivat rasismista, johon johto ei ollut puuttunut; toistuvat irtisanomiset',
            },
        ],
    },
    {
        title: 'Taloudellinen vastuu',
        color: 'var(--brand)',
        items: [
            {
                kind: 'plus',
                text: 'Toiminta ja lisenssit turvattiin maksukyvyttömyyden läpi',
            },
            {
                kind: 'plus',
                text: 'Hinnanmuutoksista ilmoitettava 30 päivää etukäteen',
            },
            {
                kind: 'minus',
                text: 'Taustalla velalla rahoitetut yritysostot: noin 250 milj. £ velkaa',
            },
            {
                kind: 'minus',
                text: 'Aloitettua laskutuskautta ei hyvitetä; sisältö voi muuttua kesken tilauksen',
            },
        ],
    },
];

export function VastuuKolme() {
    return (
        <SlideFrame
            title="Vastuullisuus kolmesta näkökulmasta"
            lead={
                <>
                    <Tag kind="teoria" className="mr-3 align-middle" />
                    Vastuullinen markkinointi tyydyttää nykyiset tarpeet
                    vaarantamatta tulevien sukupolvien mahdollisuuksia.
                </>
            }
            className="grid grid-cols-3 gap-6"
        >
            {pillars.map((pillar, index) => (
                <Step key={pillar.title} at={index + 1} from="up">
                    <Panel accent={pillar.color} className="h-full px-7 py-6">
                        <h3
                            className="mb-4 text-[30px] font-semibold"
                            style={{ color: pillar.color }}
                        >
                            {pillar.title}
                        </h3>
                        <MarkedList
                            items={pillar.items}
                            at={index + 1}
                            className="gap-3"
                            textClassName="text-[24px]"
                        />
                    </Panel>
                </Step>
            ))}
        </SlideFrame>
    );
}

const goals: {
    number: number;
    name: string;
    color: string;
    kind: MarkKind;
    text: string;
}[] = [
    {
        number: 4,
        name: 'Hyvä koulutus',
        color: '#c5192d',
        kind: 'plus',
        text: 'Koulutusalennukset',
    },
    {
        number: 5,
        name: 'Sukupuolten tasa-arvo',
        color: '#ff3a21',
        kind: 'partial',
        text: 'Lahjoitus tyttöjen musiikkijärjestölle; ei tunnuslukuja',
    },
    {
        number: 8,
        name: 'Ihmisarvoista työtä ja talouskasvua',
        color: '#a21942',
        kind: 'minus',
        text: 'Irtisanomiset ja maksukyvyttömyys',
    },
    {
        number: 10,
        name: 'Eriarvoisuuden vähentäminen',
        color: '#dd1367',
        kind: 'plus',
        text: 'Saavutettavuus ja monimuotoisuustyö',
    },
    {
        number: 12,
        name: 'Vastuullista kuluttamista',
        color: '#bf8b2e',
        kind: 'partial',
        text: 'Lisenssin saa myydä, mutta laitetuki päättyy',
    },
    {
        number: 13,
        name: 'Ilmastotekoja',
        color: '#3f7e44',
        kind: 'minus',
        text: 'Ei julkaistuja tavoitteita',
    },
];

const circular: { model: string; kind: MarkKind; text: string }[] = [
    {
        model: 'Tuote palveluna',
        kind: 'plus',
        text: '360 on käyttöoikeus omistamisen sijaan',
    },
    {
        model: 'Tuote-elinkaaren pidentäminen',
        kind: 'partial',
        text: 'Kertalisenssin saa myydä eteenpäin; laitteiden korjaus loppuu aikanaan',
    },
    {
        model: 'Jakamisalustat',
        kind: 'partial',
        text: 'Foorumilla oma alue käytettyjen lisenssien ja laitteiden kaupalle',
    },
    {
        model: 'Resurssitehokkuus ja kierrätys',
        kind: 'partial',
        text: 'Kierrätysohjeet on, materiaalitietoja ei',
    },
    {
        model: 'Uusiutuvuus',
        kind: 'minus',
        text: 'Ei tietoa uusiutuvasta energiasta tai materiaaleista',
    },
];

export function VastuuSdg() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="YK:n kestävän kehityksen tavoitteet ja kiertotalous"
            className="grid grid-cols-[1fr_1fr] gap-10"
        >
            <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                    {goals.map((goal, index) => (
                        <div
                            key={goal.number}
                            className={cn(
                                'relative flex h-[250px] flex-col rounded-2xl p-4 text-white transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                                step >= 1
                                    ? 'scale-100 opacity-100'
                                    : 'scale-75 opacity-0',
                            )}
                            style={{
                                background: goal.color,
                                transitionDelay:
                                    step >= 1 ? `${index * 110}ms` : '0ms',
                            }}
                        >
                            <div className="flex items-start justify-between">
                                <span className="text-[52px] leading-none font-bold">
                                    {goal.number}
                                </span>
                                <Mark
                                    kind={goal.kind}
                                    className="bg-black/45 text-white"
                                />
                            </div>
                            <p className="mt-1 text-[19px] leading-tight font-semibold uppercase">
                                {goal.name}
                            </p>
                            <p className="mt-auto text-[21px] leading-snug">
                                {goal.text}
                            </p>
                        </div>
                    ))}
                </div>
                <p className="text-[19px] text-muted-foreground">
                    Luokittelu on oma tulkintani. NI ei raportoi YK:n
                    tavoitteiden mukaan, ja laatat ovat omaa kuvitustani.
                </p>
            </div>

            <div className="flex flex-col gap-4">
                <Step at={2} from="left">
                    <Tag kind="teoria" />
                    <p className="mt-2 text-[23px] leading-snug text-pretty">
                        Kiertotaloudessa kulutus perustuu omistamisen sijasta
                        palvelujen käyttämiseen. Sitra erottaa viisi
                        liiketoimintamallia:
                    </p>
                    <ul className="mt-3 flex flex-col gap-2">
                        {circular.map((item) => (
                            <li
                                key={item.model}
                                className="flex items-start gap-3 text-[23px] leading-snug"
                            >
                                <Mark kind={item.kind} className="size-8" />
                                <span>
                                    <strong>{item.model}:</strong> {item.text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </Step>

                <Step at={3} className="mt-auto">
                    <Panel className="border-segment-a/50 bg-segment-a/10 py-5">
                        <Tag kind="pohdinta" />
                        <p className="mt-2 text-[24px] leading-snug text-pretty">
                            Tilausmalli näyttää kiertotaloudelta, mutta
                            digitaalisessa tuotteessa se ei säästä materiaalia.
                            Suurin vipu olisi laitteissa: korjattavuus, varaosat
                            ja pitkä ohjelmistotuki.
                        </p>
                    </Panel>
                </Step>
            </div>
        </SlideFrame>
    );
}
