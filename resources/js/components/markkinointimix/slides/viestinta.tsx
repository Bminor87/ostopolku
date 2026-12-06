import {
    Insight,
    Mark,
    Panel,
    Shot,
    SlideFrame,
    Tag,
} from '@/components/deck/slide-kit';
import type { MarkKind } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { useDeckStep } from '@/hooks/use-deck-step';
import { cn } from '@/lib/utils';

const image = (name: string) => `/images/markkinointimix/${name}.webp`;

type CommunicationForm = {
    at: number;
    name: string;
    kind: MarkKind;
    example: string;
};

const forms: CommunicationForm[] = [
    {
        at: 1,
        name: 'Mainonta',
        kind: 'plus',
        example:
            'Metan mainoskirjastossa noin 140 aktiivista mainosta Suomeen 6.12.2026',
    },
    {
        at: 1,
        name: 'Myynninedistäminen',
        kind: 'plus',
        example:
            'Cyber Sale −50 %, 14 päivän ilmainen kokeilu, arvonnat yhteisössä',
    },
    {
        at: 1,
        name: 'Henkilökohtainen myyntityö',
        kind: 'partial',
        example:
            'Ei myyjiä kuluttajille. Tuotespesialistit messuilla, oppilaitoksille oma lomake',
    },
    {
        at: 2,
        name: 'Tiedotus ja suhdetoiminta',
        kind: 'partial',
        example:
            'Lehdistöhuone ja artistiyhteistyöt, mutta uusin tiedote on heinäkuulta 2026',
    },
    {
        at: 2,
        name: 'Suoramarkkinointi',
        kind: 'plus',
        example:
            'Uutiskirje, muistutusviesti 8 päivää ennen kokeilun loppua, ilmoitukset Native Accessissa',
    },
    {
        at: 3,
        name: 'Sisältömarkkinointi',
        kind: 'plus',
        example: 'Blogin säveltäjähaastattelut ja YouTuben opetusvideot',
    },
    {
        at: 3,
        name: 'Vaikuttajamarkkinointi',
        kind: 'plus',
        example: 'Kumppanuusohjelma: tubettajat saavat komission linkeistään',
    },
    {
        at: 3,
        name: 'Ei käytössä',
        kind: 'minus',
        example:
            'TV, radio, ulkomainonta, printti ja suomenkielinen viestintä. Näyttöä näistä ei löytynyt.',
    },
];

export function ViestintaMuodot() {
    return (
        <SlideFrame
            title="Markkinointiviestinnän muodot: mitä on käytössä?"
            lead={
                <>
                    <Tag kind="teoria" className="mr-3 align-middle" />
                    Viestinnän perusmuodot ovat mainonta, myynninedistäminen,
                    myyntityö, suhdetoiminta ja suoramarkkinointi. Rinnalle ovat
                    nousseet sisältö- ja vaikuttajamarkkinointi.
                </>
            }
            className="grid grid-cols-4 grid-rows-2 gap-5"
        >
            {forms.map((form, index) => (
                <Step
                    key={form.name}
                    at={form.at}
                    from="up"
                    delay={(index % 3) * 130}
                >
                    <Panel
                        className={cn(
                            'h-full px-6 py-5',
                            form.kind === 'minus' &&
                                'border-dashed bg-transparent',
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <Mark kind={form.kind} />
                            <h3 className="text-[25px] leading-tight font-semibold">
                                {form.name}
                            </h3>
                        </div>
                        <p className="mt-3 text-[23px] leading-snug text-pretty text-muted-foreground">
                            {form.example}
                        </p>
                    </Panel>
                </Step>
            ))}
        </SlideFrame>
    );
}

const ownedChannels = [
    { value: '715 000', label: 'YouTube-tilaajaa' },
    { value: '157 598', label: 'LinkedIn-seuraajaa' },
    { value: '120 628', label: 'jäsentä yhteisöfoorumilla' },
    { value: '3 287', label: 'jäsentä Discordissa' },
];

export function OmatMediat() {
    return (
        <SlideFrame
            title="Omat mediat: yleisö, jonka NI omistaa itse"
            className="grid grid-cols-[1fr_1fr_400px] grid-rows-2 gap-x-6 gap-y-4"
        >
            <Step at={1} from="scale" className="flex min-h-0 flex-col">
                <Shot
                    fill
                    src={image('ni-360')}
                    alt="NI 360 -tilaussivu"
                    number={2}
                    caption="Tilaussivu lupaa polun ideasta valmiiseen ja tarjoaa ilmaista kokeilua"
                    refs="ni-360"
                    address="native-instruments.com/pages/360-subscription"
                />
            </Step>
            <Step
                at={1}
                from="scale"
                delay={150}
                className="flex min-h-0 flex-col"
            >
                <Shot
                    fill
                    src={image('ni-blogi')}
                    alt="NI:n blogin säveltäjähaastattelu"
                    number={3}
                    caption="Blogin säveltäjähaastattelu: sisältöä juuri persoonani kaltaiselle tekijälle"
                    refs="ni-blog-bates"
                    address="native-instruments.com/blogs/blog"
                />
            </Step>

            <div className="row-span-2 flex flex-col gap-4">
                <div>
                    <Tag kind="teoria" />
                    <p className="mt-3 text-[24px] leading-snug text-pretty">
                        Omat mediat ovat kanavia, joita yritys hallitsee itse:
                        verkkosivut, omat somekanavat ja oma suoramarkkinointi.
                    </p>
                </div>
                <Step at={2} className="flex flex-col gap-3">
                    {ownedChannels.map((channel) => (
                        <div
                            key={channel.label}
                            className="rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-3"
                        >
                            <p className="text-[36px] leading-none font-semibold text-segment-a tabular-nums">
                                {channel.value}
                            </p>
                            <p className="mt-1 text-[20px] text-muted-foreground">
                                {channel.label}
                            </p>
                        </div>
                    ))}
                    <p className="text-[22px] leading-snug text-pretty">
                        Lisäksi uutiskirje ja Native Access, jonka jokainen
                        käyttäjä avaa.
                    </p>
                </Step>
            </div>

            <Step
                at={1}
                from="scale"
                delay={300}
                className="flex min-h-0 flex-col"
            >
                <Shot
                    fill
                    src={image('youtube-kanava')}
                    alt="Native Instrumentsin YouTube-kanava"
                    number={4}
                    caption="YouTube-kanava: 715 000 tilaajaa ja 1 400 videota"
                    refs="ni-youtube"
                    address="youtube.com/@NativeInstruments"
                />
            </Step>
            <Step
                at={1}
                from="scale"
                delay={450}
                className="flex min-h-0 flex-col"
            >
                <Shot
                    fill
                    src={image('ni-yhteiso')}
                    alt="Native Instrumentsin yhteisöfoorumi"
                    number={5}
                    caption="Oma yhteisöfoorumi ja sen arvonta"
                    refs="ni-forum"
                    address="community.native-instruments.com"
                />
            </Step>
        </SlideFrame>
    );
}

export function OstetutMediat() {
    return (
        <SlideFrame
            title="Ostetut mediat: kampanjamainontaa ja kumppanilinkkejä"
            className="flex flex-col justify-between gap-5"
        >
            <div className="grid grid-cols-3 gap-6">
                <Step at={0} from="none" className="flex min-h-0 flex-col">
                    <Shot
                        src={image('meta-mainoskirjasto')}
                        alt="Metan mainoskirjasto: Native Instrumentsin mainokset"
                        number={6}
                        caption="Metan mainoskirjasto: noin 140 aktiivista mainosta Suomeen, kärjessä Cyber Sale"
                        refs="meta-ads"
                        address="facebook.com/ads/library"
                    />
                </Step>
                <Step at={1} from="scale" className="flex min-h-0 flex-col">
                    <Shot
                        src={image('youtube-affiliate')}
                        alt="Tubettajan Komplete 26 -video"
                        number={7}
                        caption="Tubettajan esittelyvideo: kuvauksessa kumppanuuslinkki (aff link)"
                        refs="gibbons"
                        address="youtube.com"
                    />
                </Step>
                <Step
                    at={1}
                    from="scale"
                    delay={150}
                    className="flex min-h-0 flex-col"
                >
                    <Shot
                        src={image('ni-affiliate')}
                        alt="NI:n ohje kumppanuusohjelmaan liittymisestä"
                        number={8}
                        caption="NI:n ohje kumppanuusohjelmaan: palkkio maksetaan toteutuneesta myynnistä"
                        refs="ni-affiliate"
                        address="support.native-instruments.com"
                    />
                </Step>
            </div>

            <Step at={2}>
                <Insight label="Oma päätelmä">
                    Ostettu media on taktista: mainokset myyvät alennusta, eivät
                    brändiä. Lanseerausvideolla on 4,1 miljoonaa katselua
                    kanavalla, jolla on 715 000 tilaajaa, joten levitystä on
                    todennäköisesti myös ostettu.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

export function AnsaitutMediat() {
    return (
        <SlideFrame
            title="Ansaitut mediat: kaksiteräinen miekka"
            className="flex flex-col justify-between gap-5"
        >
            <div className="grid grid-cols-3 gap-6">
                <Step at={0} from="none" className="flex min-h-0 flex-col">
                    <Shot
                        src={image('sos-arvio')}
                        alt="Sound On Soundin arvio Kontakt 8:sta"
                        number={9}
                        caption="Asiantuntija-arvio kiittää tuotetta"
                        refs="walden"
                        address="soundonsound.com/reviews"
                    />
                </Step>
                <Step at={1} from="scale" className="flex min-h-0 flex-col">
                    <Shot
                        src={image('trustpilot')}
                        alt="Native Instrumentsin Trustpilot-sivu"
                        number={10}
                        caption="Asiakasarviot: 1,9 / 5 ja 489 arvostelua. NI ei ole vastannut kielteisiin."
                        refs="trustpilot"
                        address="trustpilot.com"
                    />
                </Step>
                <Step
                    at={1}
                    from="scale"
                    delay={150}
                    className="flex min-h-0 flex-col"
                >
                    <Shot
                        src={image('musicradar-uutinen')}
                        alt="MusicRadarin uutinen Britannian toimiston sulkemisesta"
                        number={11}
                        caption="Uutisointi toimiston sulkemisesta ja johdon lähdöstä"
                        refs="mullen-uk"
                        address="musicradar.com"
                    />
                </Step>
            </div>

            <Step at={2}>
                <Insight>
                    Ansaittua mediaa ei voi ostaa eikä hallita. Arviot ja
                    palkinnot kehuvat tuotetta, mutta asiakkaat ja uutiset
                    moittivat yritystä. Riippumaton video tilanteesta keräsi yli
                    55 000 katselua.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

const mediaGroups = [
    {
        at: 1,
        title: 'Omat',
        color: 'var(--segment-a)',
        position: 'left-0 top-0',
        items: [
            'Verkkosivu ja blogi',
            'YouTube, some, foorumi',
            'Uutiskirje',
            'Native Access',
        ],
    },
    {
        at: 2,
        title: 'Ostetut',
        color: 'var(--brand)',
        position: 'right-0 top-0',
        items: ['Meta-mainonta', 'Kumppanuuslinkit', 'Maksettu videolevitys'],
    },
    {
        at: 3,
        title: 'Ansaitut',
        color: 'var(--segment-c)',
        position: 'left-1/2 bottom-0 -translate-x-1/2',
        items: [
            'Lehtiarviot ja palkinnot',
            'Trustpilot, foorumit',
            'Uutiset yhtiön tilanteesta',
        ],
    },
];

export function Mediakartta() {
    const step = useDeckStep();

    return (
        <SlideFrame
            title="Mediakartta: neljä mediaryhmää, kaksi eri tarinaa"
            className="grid grid-cols-[760px_1fr] gap-12"
        >
            <div className="relative h-[640px] w-[760px]">
                {mediaGroups.map((group) => (
                    <div
                        key={group.title}
                        className={cn(
                            'absolute flex size-[372px] flex-col items-center justify-center rounded-full border-4 px-12 text-center transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                            group.position,
                            step >= group.at
                                ? 'scale-100 opacity-100'
                                : 'scale-50 opacity-0',
                        )}
                        style={{
                            borderColor: group.color,
                            background: `color-mix(in oklab, ${group.color} 16%, transparent)`,
                        }}
                    >
                        <h3
                            className="text-[36px] font-semibold"
                            style={{ color: group.color }}
                        >
                            {group.title}
                        </h3>
                        <ul className="mt-2 flex flex-col gap-1 text-[22px] leading-tight">
                            {group.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-5">
                <div>
                    <Tag kind="teoria" />
                    <p className="mt-3 text-[25px] leading-snug text-pretty">
                        Mediat jaetaan omiin, ostettuihin ja ansaittuihin.
                        Neljäs ryhmä on kumppanimediat: näkyvyys
                        yhteistyökumppanien kanavissa.
                    </p>
                </div>

                <Step at={3} from="left">
                    <Panel accent="var(--segment-d)" className="py-5">
                        <h3 className="text-[26px] font-semibold text-segment-d">
                            Kumppanimediat
                        </h3>
                        <ul className="mt-2 flex flex-col gap-1.5 text-[22px] leading-snug">
                            <li>
                                Jälleenmyyjien brändisivut, esimerkiksi DLX
                                Music suomeksi
                            </li>
                            <li>
                                NKS-kumppanit: Arturia mainitsee NI:n
                                ohjelmistot koskettimistonsa sivulla
                            </li>
                            <li>Uuden omistajan inMusicin tiedotteet</li>
                        </ul>
                    </Panel>
                </Step>

                <Step at={4}>
                    <Insight className="flex-col gap-3">
                        Integroitu viestintä pettää. Omissa kanavissa toiminta
                        jatkuu normaalisti, ansaitussa mediassa puhutaan
                        irtisanomisista. Ristiriitaiset viestit syövät
                        uskottavuutta.
                    </Insight>
                </Step>
            </div>
        </SlideFrame>
    );
}
