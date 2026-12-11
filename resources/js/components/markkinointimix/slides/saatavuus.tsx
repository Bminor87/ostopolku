import type { ReactNode } from 'react';
import {
    Connector,
    Insight,
    MarkedList,
    Panel,
    SlideFrame,
    Tag,
} from '@/components/deck/slide-kit';
import type { MarkedItem } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';
import { cn } from '@/lib/utils';

function ChannelNode({
    children,
    note,
    className,
}: {
    children: ReactNode;
    note?: string;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'shrink-0 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-center',
                className,
            )}
        >
            <p className="text-[24px] leading-tight font-semibold">
                {children}
            </p>
            {note && (
                <p className="mt-0.5 text-[18px] leading-tight text-muted-foreground">
                    {note}
                </p>
            )}
        </div>
    );
}

const channels = [
    {
        at: 1,
        label: 'Suora kanava',
        note: 'NI 360 myydään vain näin',
        color: 'var(--segment-d)',
        nodes: [{ name: 'NI:n verkkokauppa', note: 'tilaus ja maksu' }],
    },
    {
        at: 2,
        label: 'Yksi porras',
        note: 'kertalisenssit ja laitteet',
        color: 'var(--brand)',
        nodes: [
            {
                name: 'Jälleenmyyjä',
                note: 'Thomann, DLX Music, F-Musiikki',
            },
        ],
    },
    {
        at: 3,
        label: 'Kaksi porrasta',
        note: 'laitteet osassa maista',
        color: 'var(--segment-a)',
        nodes: [
            { name: 'Maan jakelija', note: 'maahantuonti' },
            { name: 'Jälleenmyyjä', note: 'erikoisliike' },
        ],
    },
];

const reachLabel =
    'text-[20px] font-semibold tracking-wider text-segment-d uppercase';

const reachExternal: MarkedItem[] = [
    { kind: 'plus', text: 'Auki aina, hinnat euroina, toimitus minuuteissa' },
    {
        kind: 'minus',
        text: 'Ei suomea eikä puhelinnumeroa: yhteys alkaa tekoälychatista',
    },
];

const reachInternal: MarkedItem[] = [
    {
        kind: 'plus',
        text: 'Kokonaan digitaalinen: verkkokauppa ja Native Access',
    },
    {
        kind: 'minus',
        text: 'Hinnat eivät näy tilaussivulla ennen kokeilun aloittamista',
    },
];

export function Kanavat() {
    return (
        <SlideFrame
            title="Saatavuus ja palveluympäristö: kolme reittiä, yksi portti"
            className="flex flex-col gap-8"
        >
            <div className="grid grid-cols-[270px_1fr_290px_200px] items-stretch gap-0">
                <div className="flex items-center">
                    <ChannelNode
                        note="inMusic NI GmbH, Berliini"
                        className="w-full border-brand/60 bg-brand/15 py-6"
                    >
                        Native Instruments
                    </ChannelNode>
                </div>

                <div className="flex flex-col justify-center gap-12 px-3 pt-8">
                    {channels.map((channel) => (
                        <Step
                            key={channel.label}
                            at={channel.at}
                            from="right"
                            className="flex items-center gap-3"
                        >
                            <div className="relative flex flex-1 items-center">
                                <p className="absolute -top-9 left-0 text-[21px] leading-tight whitespace-nowrap">
                                    <span
                                        className="font-semibold"
                                        style={{ color: channel.color }}
                                    >
                                        {channel.label}
                                    </span>{' '}
                                    <span className="text-muted-foreground">
                                        · {channel.note}
                                    </span>
                                </p>
                                <Connector color={channel.color} />
                            </div>
                            {channel.nodes.map((node, index) => (
                                <div
                                    key={node.name}
                                    className={
                                        index < channel.nodes.length - 1
                                            ? 'flex items-center gap-3'
                                            : 'contents'
                                    }
                                >
                                    <ChannelNode note={node.note}>
                                        {node.name}
                                    </ChannelNode>
                                    {index < channel.nodes.length - 1 && (
                                        <Connector
                                            color={channel.color}
                                            className="w-12 flex-none"
                                        />
                                    )}
                                </div>
                            ))}
                            <Connector
                                color={channel.color}
                                className="w-16 flex-none"
                            />
                        </Step>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <ChannelNode
                        note="lataa, aktivoi, päivittää"
                        className="w-full border-segment-d/60 bg-segment-d/15 py-6"
                    >
                        Native Access
                    </ChannelNode>
                    <Connector
                        color="var(--segment-d)"
                        className="w-8 flex-none"
                    />
                </div>

                <div className="flex items-center">
                    <ChannelNode className="w-full py-6">Asiakas</ChannelNode>
                </div>
            </div>

            <Step at={4} className="mt-auto grid grid-cols-3 gap-5">
                <Panel className="py-5">
                    <p className={reachLabel}>Jakelu ja logistiikka</p>
                    <p className="mt-2 text-[23px] leading-snug text-pretty">
                        Selektiivinen jakelu: vain alan erikoisliikkeitä,
                        Suomessa kaksi. NI 360 myydään vain NI:n omassa
                        kanavassa. Ohjelmisto on käytössä minuuteissa.
                    </p>
                    <Tag kind="pohdinta" className="mt-3 text-[15px]">
                        Oma tulkinta
                    </Tag>
                </Panel>
                <Panel className="py-5">
                    <p className={reachLabel}>Ulkoinen saatavuus</p>
                    <MarkedList
                        items={reachExternal}
                        at={4}
                        className="mt-3 gap-3"
                        textClassName="text-[23px]"
                    />
                </Panel>
                <Panel className="py-5">
                    <p className={reachLabel}>
                        Sisäinen saatavuus ja palveluympäristö
                    </p>
                    <MarkedList
                        items={reachInternal}
                        at={4}
                        className="mt-3 gap-3"
                        textClassName="text-[23px]"
                    />
                </Panel>
            </Step>
        </SlideFrame>
    );
}

const external: MarkedItem[] = [
    {
        kind: 'plus',
        text: 'Verkkokauppa auki aina, toimitus minuuteissa',
    },
    {
        kind: 'plus',
        text: 'Seitsemän valuuttaa; Suomessa hinnat euroina',
    },
    {
        kind: 'plus',
        text: '”Try 360” on nostettu päävalikkoon',
    },
    {
        kind: 'minus',
        text: 'Kuusi kieltä, mutta ei suomea',
    },
    {
        kind: 'minus',
        text: 'Ei puhelinnumeroa: yhteys alkaa tekoälychatista',
    },
    {
        kind: 'minus',
        text: 'Suomessa kaksi jälleenmyyjää, eikä 360:tä myydä niissä',
    },
];

const internal: MarkedItem[] = [
    {
        kind: 'plus',
        text: 'Selkeä valikko: musiikin tuotanto, DJ-tuotteet, 360',
    },
    {
        kind: 'plus',
        text: 'Kolme tasokorttia, joista suosituin ja paras arvo on merkitty',
    },
    {
        kind: 'plus',
        text: 'Native Access hoitaa lataukset, päivitykset ja tilauksen',
    },
    {
        kind: 'minus',
        text: 'Hinnat eivät näy tilaussivulla ennen kokeilun aloittamista',
    },
    {
        kind: 'minus',
        text: 'Native Access vaatii verkon ja kirjautumisen',
    },
    {
        kind: 'minus',
        text: 'Pro vaatii jopa teratavun levytilaa',
    },
];

export function Saatavuus() {
    return (
        <SlideFrame
            title="Ulkoinen ja sisäinen saatavuus verkkokaupassa"
            className="flex flex-col gap-6"
        >
            <div className="grid grid-cols-2 gap-7">
                <Step at={1} from="right">
                    <Panel accent="var(--segment-d)" className="h-full">
                        <h3 className="text-[32px] font-semibold">
                            Ulkoinen saatavuus
                        </h3>
                        <p className="mt-1 mb-5 text-[22px] text-muted-foreground">
                            Löytääkö asiakas perille, ja saako hän yhteyden?
                        </p>
                        <MarkedList
                            items={external}
                            at={1}
                            textClassName="text-[24px]"
                        />
                    </Panel>
                </Step>
                <Step at={2} from="left">
                    <Panel accent="var(--segment-a)" className="h-full">
                        <h3 className="text-[32px] font-semibold">
                            Sisäinen saatavuus
                        </h3>
                        <p className="mt-1 mb-5 text-[22px] text-muted-foreground">
                            Onko asiointi perillä vaivatonta?
                        </p>
                        <MarkedList
                            items={internal}
                            at={2}
                            textClassName="text-[24px]"
                        />
                    </Panel>
                </Step>
            </div>

            <Step at={3}>
                <Insight>
                    Ovi on aina auki, mutta opasteet ovat englanniksi ja
                    hintalappu on piilossa. Digitaalisessa kaupassa sisäinen
                    saatavuus on sama asia kuin käytettävyys.
                </Insight>
            </Step>
        </SlideFrame>
    );
}
