import { RadarChart } from '@/components/deck/charts';
import { Insight, SlideFrame, Tag } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

const scores = [
    {
        label: 'Tuote',
        value: 4.5,
        target: 4.5,
        note: 'alan standardi, syvä valikoima',
    },
    {
        label: 'Hinta',
        value: 3,
        target: 3.5,
        note: 'toimiva versiointi; vertailun kallein, alennuskierre',
    },
    {
        label: 'Saatavuus',
        value: 3.5,
        target: 4,
        note: 'aina auki, ei suomeksi',
    },
    {
        label: 'Viestintä',
        value: 3.5,
        target: 4,
        note: 'vahvat omat mediat, ristiriitainen tarina',
    },
    {
        label: 'Ympäristö',
        value: 3.5,
        target: 4,
        note: 'selkeä ilme, hauras Native Access',
    },
    {
        label: 'Ihmiset',
        value: 2,
        target: 3.5,
        note: 'osaaminen karsittu, tuki tekoälyllä',
    },
    {
        label: 'Prosessit',
        value: 2,
        target: 3.5,
        note: 'asennus ja laskutus kompastuvat',
    },
];

export function AnalyysiTutka() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Kokonaiskuva: vahva tuote, korkea hinta, heikko palvelu"
            className="grid grid-cols-[680px_1fr] items-center gap-12"
        >
            <RadarChart
                axes={scores}
                size={660}
                at={1}
                target={scores.map((score) => score.target)}
                targetAt={2}
            />

            <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                    <Tag kind="pohdinta">Oma arvio asteikolla 1–5</Tag>
                    <span
                        className={cn(
                            'flex items-center gap-2 text-[20px] text-segment-c transition-opacity duration-700',
                            step >= 2 ? 'opacity-100' : 'opacity-0',
                        )}
                    >
                        <span className="h-0 w-10 border-t-[3px] border-dashed border-segment-c" />
                        tavoite kehitysehdotusten jälkeen
                    </span>
                </div>

                <ul className="flex flex-col gap-2">
                    {scores.map((score, index) => (
                        <li
                            key={score.label}
                            className={cn(
                                'grid grid-cols-[150px_70px_1fr] items-baseline gap-3 text-[25px] transition-all duration-700',
                                step >= 1
                                    ? 'translate-x-0 opacity-100'
                                    : 'translate-x-8 opacity-0',
                            )}
                            style={{
                                transitionDelay:
                                    step >= 1
                                        ? `${300 + index * 100}ms`
                                        : '0ms',
                            }}
                        >
                            <span className="font-semibold">{score.label}</span>
                            <span
                                className={cn(
                                    'font-semibold tabular-nums',
                                    score.value >= 4
                                        ? 'text-segment-c'
                                        : score.value >= 3
                                          ? 'text-brand'
                                          : 'text-red-400',
                                )}
                            >
                                {score.value.toLocaleString('fi-FI')}
                            </span>
                            <span className="text-[22px] text-muted-foreground">
                                {score.note}
                            </span>
                        </li>
                    ))}
                </ul>

                <Step at={3}>
                    <Insight label="Johtopäätös">
                        Tuote saa asiakkaan aloittamaan tilauksen. Hinta,
                        ihmiset ja prosessit ratkaisevat, jatkaako hän sitä.
                        Tilausmallissa tulot syntyvät vasta, kun asiakas maksaa
                        kuukaudesta toiseen.
                    </Insight>
                </Step>
            </div>
        </SlideFrame>
    );
}

const assessment = [
    {
        at: 1,
        tool: 'Tuote',
        good: 'Kontakt-alusta, syvä valikoima ja kolme selkeää tasoa',
        improve:
            'Mitään ei jää omaksi ja sisältö voi muuttua: tilaajalle jotain pysyvää',
    },
    {
        at: 1,
        tool: 'Brändi',
        good: 'Tuotebrändit ovat alansa standardeja',
        improve: 'Yritysbrändin luottamus: avoimuus omistajanvaihdoksesta',
    },
    {
        at: 1,
        tool: 'Hinta',
        good: 'Versiointi ja porrastus tavoittavat eri maksukyvyt',
        improve:
            'Alennuskierre ja piilotetut hinnat: kanta-asiakasetu kampanjan tilalle',
    },
    {
        at: 2,
        tool: 'Saatavuus',
        good: 'Auki aina, toimitus minuuteissa',
        improve:
            'Ei suomea, 360 vain yhdestä kanavasta: lokalisointi ja lahjakortit jälleenmyyjille',
    },
    {
        at: 2,
        tool: 'Viestintä',
        good: 'Suuret omat yleisöt ja kohdennettu sisältö säveltäjille',
        improve:
            'Hiljaisuus ja ristiriita ansaitun median kanssa: vastaukset arvioihin, säännöllinen tilannekatsaus',
    },
    {
        at: 2,
        tool: 'Palveluympäristö',
        good: 'Selkeä ilme ja saavutettavuustyö',
        improve:
            'Native Access on pakollinen ja hauras: vakaus ennen uusia ominaisuuksia',
    },
    {
        at: 3,
        tool: 'Ihmiset',
        good: 'Syvä tuoteosaaminen ja aktiivinen yhteisö',
        improve:
            'Tuki karsittu ja tekoälyn varassa: ihminen tueksi ja julkinen vasteaika',
    },
    {
        at: 3,
        tool: 'Prosessit',
        good: 'Kokeilu, tason vaihto ja peruminen sujuvat itsepalveluna',
        improve:
            'Asennus ja laskutus kompastuvat: opastettu käyttöönotto ja poistumiskysely',
    },
    {
        at: 3,
        tool: 'Vastuullisuus',
        good: 'Saavutettavuus, koulutusalennukset, vastuullinen tekoälyaineisto',
        improve:
            'Ei raportointia ja lyhyt laitetuki: vastuullisuusohjelma ja korjauspalvelu',
    },
];

export function AnalyysiTaulukko() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Onnistumiset ja kehitystarpeet kilpailukeinoittain"
            className="flex flex-col"
        >
            <div className="grid grid-cols-[210px_1fr_1.25fr] gap-x-6 border-b border-white/25 pb-2 text-[20px] font-semibold tracking-wider uppercase">
                <span className="text-muted-foreground">Kilpailukeino</span>
                <span className="text-segment-c">Onnistuu</span>
                <span className="text-brand">Kehitettävää ja ehdotus</span>
            </div>
            {assessment.map((row, index) => (
                <div
                    key={row.tool}
                    className={cn(
                        'grid grid-cols-[210px_1fr_1.25fr] items-center gap-x-6 border-b border-white/10 py-3 text-[23.5px] leading-snug transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        step >= row.at
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-4 opacity-0',
                    )}
                    style={{
                        transitionDelay:
                            step >= row.at ? `${(index % 3) * 130}ms` : '0ms',
                    }}
                >
                    <span className="text-[26px] font-semibold">
                        {row.tool}
                    </span>
                    <span>{row.good}</span>
                    <span>{row.improve}</span>
                </div>
            ))}
        </SlideFrame>
    );
}

const recommendations = [
    {
        at: 1,
        title: 'Palauta ihminen tukeen',
        text: 'Julkinen 24 tunnin vasteaika ja vastaus jokaiseen Trustpilot-arvioon.',
        serves: 'Ihmiset, prosessit',
    },
    {
        at: 1,
        title: 'Vuokrasta omaksi',
        text: 'Tilaaja valitsee vuosittain yhden tai kaksi tuotetta pysyvästi omakseen, kuten Slate Digitalilla.',
        serves: 'Tuote, hinta',
    },
    {
        at: 2,
        title: 'Hinta näkyviin, alennuskierre poikki',
        text: 'Hinnat tilaussivulle ja pitkäaikaiselle tilaajalle kanta-asiakasetu.',
        serves: 'Hinta, saatavuus',
    },
    {
        at: 2,
        title: 'Yksi rehellinen ääni',
        text: 'Säännöllinen tilannekatsaus omistajanvaihdoksesta kaikissa omissa kanavissa.',
        serves: 'Viestintä, brändi',
    },
    {
        at: 2,
        title: 'Vastuullisuus näkyväksi',
        text: 'Korjaus- ja varaosapalvelu, tukiaikalupaus laitteille ja ensimmäinen vastuullisuusraportti.',
        serves: 'Vastuullisuus, ympäristö',
    },
];

export function Suositukset() {
    return (
        <SlideFrame
            title="Viisi kehitysehdotusta"
            className="flex flex-col gap-6"
        >
            <div className="grid grid-cols-5 gap-4">
                {recommendations.map((item, index) => (
                    <Step
                        key={item.title}
                        at={item.at}
                        from="up"
                        delay={index % 2 === 1 ? 180 : 0}
                    >
                        <div className="flex h-full min-h-[470px] flex-col rounded-3xl border border-white/12 bg-white/[0.06] p-6">
                            <span className="flex size-14 items-center justify-center rounded-full bg-segment-a text-[30px] font-bold text-black">
                                {index + 1}
                            </span>
                            <h3 className="mt-4 text-[30px] leading-tight font-semibold text-balance">
                                {item.title}
                            </h3>
                            <p className="mt-3 text-[25px] leading-snug text-pretty text-muted-foreground">
                                {item.text}
                            </p>
                            <p className="mt-auto pt-4 text-[18px] font-semibold tracking-wider text-segment-a uppercase">
                                {item.serves}
                            </p>
                        </div>
                    </Step>
                ))}
            </div>

            <Step at={3} className="mt-auto">
                <Insight label="Yhteinen nimittäjä">
                    Luottamus. Tuote on jo ansainnut sen. Palvelun pitää ansaita
                    se takaisin.
                </Insight>
            </Step>
        </SlideFrame>
    );
}
