import {
    Insight,
    MarkedList,
    Panel,
    Shot,
    SlideFrame,
} from '@/components/deck/slide-kit';
import type { MarkedItem } from '@/components/deck/slide-kit';
import { Step } from '@/components/deck/step';

const swatches = [
    { hex: '#161819', label: 'teksti ja logo' },
    { hex: '#FFFFFF', label: 'tausta' },
    { hex: '#ECEDEE', label: 'osiot' },
    { hex: '#343A40', label: 'painikkeet' },
];

const identifierLabel =
    'text-[20px] font-semibold tracking-widest text-segment-b uppercase';

/**
 * The brand in one slide: its visible identifiers next to the home page,
 * and below them what the image in the customer's mind rests on.
 */
export function Brandi() {
    return (
        <SlideFrame
            title="Brändi: hillityt tunnisteet, vahvat tuotebrändit"
            className="flex flex-col gap-6"
        >
            <div className="grid grid-cols-[1fr_1.05fr] gap-12">
                <Shot
                    src="/images/markkinointimix/ni-etusivu.webp"
                    alt="Native Instrumentsin verkkosivun etusivu"
                    number={1}
                    caption="NI:n etusivu: logo, mustavalkoinen kehys ja kampanjan värit"
                    refs="ni-home"
                    address="native-instruments.com"
                />

                <div className="flex flex-col gap-4">
                    <Step at={1} from="left">
                        <p className={identifierLabel}>Logo</p>
                        <p className="mt-1 text-[24px] leading-snug text-pretty">
                            Vuonna 2023 uudistettu NI-monogrammi ja sen rinnalla
                            sanamerkki suuraakkosin.
                        </p>
                    </Step>

                    <Step at={2} from="left">
                        <p className={identifierLabel}>Brändivärit</p>
                        <div className="mt-2 flex items-center gap-3">
                            {swatches.map((swatch) => (
                                <div key={swatch.hex} className="text-center">
                                    <span
                                        className="block h-12 w-20 rounded-xl border border-white/25"
                                        style={{ background: swatch.hex }}
                                    />
                                    <span className="mt-1 block text-[16px] text-muted-foreground">
                                        {swatch.hex}
                                    </span>
                                </div>
                            ))}
                            <p className="ml-2 text-[22px] leading-snug text-pretty">
                                Ei omaa korostusväriä: väri tulee tuotekuvista.
                                <span className="block text-[17px] text-muted-foreground">
                                    Oma havainto. Brändiohjeistoa ei ole
                                    julkaistu.
                                </span>
                            </p>
                        </div>
                    </Step>

                    <Step at={3} from="left">
                        <p className={identifierLabel}>Slogan</p>
                        <p className="mt-1 text-[24px] leading-snug text-pretty">
                            Virallista slogania ei ole nimetty. Pääotsikoissa
                            toistuvat <em>Exploring the future of sound</em> ja{' '}
                            <em>From the first spark to the final touches</em>.
                        </p>
                    </Step>

                    <Step at={4} from="left">
                        <p className={identifierLabel}>Äänensävy</p>
                        <p className="mt-1 text-[24px] leading-snug text-pretty">
                            Sinutteleva, kannustava ja lyhytlauseinen. Puhuu
                            tekijälle tämän musiikista, ei tekniikasta.
                        </p>
                    </Step>
                </div>
            </div>

            <Step at={5} className="mt-auto">
                <Insight label="Mielikuva">
                    Mielikuvaa kantavat tuotebrändit: Kontakt 8 on Sound On
                    Soundin vuoden 2026 ohjelmistosoitin. Yritysbrändiä
                    murentavat maksukyvyttömyys, irtisanomiset ja
                    Trustpilot-arvosana 1,9 / 5.
                </Insight>
            </Step>
        </SlideFrame>
    );
}

const brands = ['Komplete', 'Kontakt', 'Maschine', 'Traktor', 'NKS'];

const strengths: MarkedItem[] = [
    {
        kind: 'plus',
        text: 'Sound On Sound pitää Kontaktia alansa standardina',
    },
    {
        kind: 'plus',
        text: 'SOS Awards 2026: Kontakt 8 vuoden ohjelmistosoitin',
    },
    {
        kind: 'plus',
        text: 'KVR:n lukijaäänestys 2025: Kontakt Hall of Fameen',
    },
];

const weaknesses: MarkedItem[] = [
    {
        kind: 'minus',
        text: 'Logouudistus 2023 sai yhteisöltä nuivan vastaanoton: vaikea lukea',
    },
    {
        kind: 'minus',
        text: 'Maksukyvyttömyys, irtisanomiset ja epäselvä suunta',
    },
    { kind: 'minus', text: 'Trustpilot-arvosana 1,9 / 5' },
];

export function BrandiMaine() {
    return (
        <SlideFrame
            title="Brändi asiakkaan päässä: tuotteet kantavat, yritys horjuu"
            className="flex flex-col gap-6"
        >
            <Step at={1} from="scale">
                <div className="flex flex-col items-center">
                    <span className="rounded-2xl bg-white px-8 py-3 text-[30px] font-semibold text-black">
                        Native Instruments
                    </span>
                    <span className="h-7 w-0.5 bg-white/40" />
                    <span className="h-0.5 w-[1010px] bg-white/40" />
                    <div className="grid w-[1260px] grid-cols-5">
                        {brands.map((brand) => (
                            <div
                                key={brand}
                                className="flex flex-col items-center"
                            >
                                <span className="h-7 w-0.5 bg-white/40" />
                                <span className="rounded-xl border border-white/25 bg-white/10 px-6 py-2 text-[26px] font-medium">
                                    {brand}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-3 text-[21px] text-muted-foreground">
                        Brändiarkkitehtuuri: yksi yritysbrändi, vahvat
                        tuotebrändit ja NKS-yhteensopivuusmerkki
                    </p>
                </div>
            </Step>

            <div className="grid grid-cols-2 gap-6">
                <Step at={2} from="right">
                    <Panel accent="var(--segment-c)" className="h-full py-6">
                        <h3 className="mb-4 text-[28px] font-semibold">
                            Mikä vahvistaa mielikuvaa
                        </h3>
                        <MarkedList
                            items={strengths}
                            at={2}
                            textClassName="text-[24px]"
                        />
                    </Panel>
                </Step>
                <Step at={2} from="left" delay={150}>
                    <Panel accent="#f87171" className="h-full py-6">
                        <h3 className="mb-4 text-[28px] font-semibold">
                            Mikä murentaa sitä
                        </h3>
                        <MarkedList
                            items={weaknesses}
                            at={2}
                            textClassName="text-[24px]"
                        />
                    </Panel>
                </Step>
            </div>

            <Step at={3}>
                <Insight>
                    Lupaus innostaa tekijöitä ei riitä, jos asiakas ei luota
                    siihen, että työkalut ja tuki ovat olemassa huomennakin.
                    Brändi on lupaus, ja lupaus punnitaan palvelussa.
                </Insight>
            </Step>
        </SlideFrame>
    );
}
