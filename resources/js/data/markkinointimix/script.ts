import type { SlideScript } from '@/components/deck/types';

/**
 * The spoken script of the presentation, slide by slide. Each block is
 * spoken during the key press it names, so the script page, the
 * downloadable document and the presenter view all stay in step with the
 * slides.
 *
 * The script is written for listeners who know marketing but have never
 * heard of the company or of music software: marketing terms are used
 * without explanation, and product names are explained when they first come
 * up. The appendix and reference slides after the thank-you slide have no
 * script.
 */
export const slideScripts: SlideScript[] = [
    {
        id: 'kansi',
        blocks: [
            {
                step: 0,
                text: 'Hei kaikki! Olen Jesse Hellman. Analysoin saksalaisen Native Instrumentsin ja sen tilauspalvelun NI 360:n markkinointimixin.',
            },
            {
                step: 0,
                text: 'Lyhyt tausta: suuri osa nykymusiikista tehdään tietokoneella. Elokuvan sinfoniaorkesterin on voinut soittaa yksi ihminen koskettimistolla. Äänet tulevat ohjelmistosoittimesta eli ohjelmasta, johon oikean soittimen äänet on äänitetty valmiiksi.',
            },
            {
                step: 0,
                text: 'Native Instruments tekee näitä soittimia. NI 360 on ikään kuin musiikintekijän Netflix: kuukausimaksulla saa käyttöönsä koko valikoiman.',
            },
        ],
        guesses: [
            'Johdannon taustatieto musiikin tekemisestä tietokoneella on omaa alan tuntemustani, ei lähteistä poimittua.',
        ],
    },
    {
        id: 'yritys',
        blocks: [
            {
                step: 0,
                text: 'Yritys on berliiniläinen, kolmekymmentä vuotta vanha ja alallaan iso: rekisteröityneitä käyttäjiä on uuden omistajan mukaan yli 25 miljoonaa.',
            },
            {
                step: 1,
                text: 'Viime vuodet ovat olleet myrskyisiä. Tilauspalvelu esiteltiin toukokuussa 2024. Tammikuussa 2026 yhtiö hakeutui maksukyvyttömyysmenettelyyn, ja heinäkuussa se siirtyi yhdysvaltalaiselle inMusic-konsernille. Elokuussa uutisoitiin noin sadasta irtisanotusta. Tätä lukua omistaja ei ole vahvistanut.',
            },
            {
                step: 2,
                text: 'Väitteeni on tämä: tuote saa asiakkaan aloittamaan tilauksen, mutta jatkaminen riippuu hinnasta ja palvelusta eli ihmisistä ja prosesseista. Juuri ne ovat yhtiön heikoimmat kilpailukeinot.',
            },
        ],
    },
    {
        id: 'tarjooma',
        blocks: [
            {
                step: 0,
                text: 'Lajitelma on kapea: ohjelmistot, laitteet ja palvelut. Valikoima sen sijaan on poikkeuksellisen syvä. Laskin verkkokaupasta yli seitsemänsataa ohjelmistosoitinta, mutta laitteita vain kolmetoista. Palveluista tärkein on NI 360 -tilaus.',
            },
            {
                step: 1,
                text: 'Suurin osa soittimista on muiden yritysten tekemiä. NI myy siis ennen kaikkea alustaa, jolle muut rakentavat, samaan tapaan kuin pelikonsolin valmistaja.',
            },
        ],
        guesses: [
            'Tuotteiden lukumäärät ovat omaa laskentaani NI:n verkkokaupan tuotelistoista 6.12.2026. NI ei julkaise niitä itse.',
        ],
    },
    {
        id: 'erottautuminen',
        blocks: [
            {
                step: 0,
                text: 'Tilaus vastaa selkeään tarpeeseen: laaja ja ajantasainen soitinvalikoima heti, ilman tuhansien eurojen kertaostoa. Kilpailevia tilauksia on useita, ja NI 360 Pro on niistä selvästi kallein.',
            },
            {
                step: 1,
                text: 'NI erottuu Kontaktilla. Se on ohjelma, jonka sisällä satojen muiden valmistajien soittimet toimivat, ja alan lehti pitää sitä standardina. Heikkous on omistus: kahdella kilpailijalla tilaaja saa joka vuosi tuotteita omakseen, NI:llä ei mitään.',
            },
        ],
    },
    {
        id: 'brandi',
        blocks: [
            {
                step: 0,
                text: 'Brändin tunnisteet ovat hillityt. Logo uudistettiin vuonna 2023, värimaailma on mustavalkoinen ja äänensävy sinutteleva ja kannustava. Virallista slogania en löytänyt.',
            },
            {
                step: 1,
                text: 'Mielikuvaa kantavat tuotebrändit: ammattilehti Sound On Sound palkitsi Kontaktin tänä vuonna vuoden ohjelmistosoittimena. Yritysbrändiä taas murentavat maksukyvyttömyys, irtisanomiset ja arviosivusto Trustpilotin arvosana 1,9 viidestä.',
            },
        ],
        guesses: [
            'Brändivärit ovat oma havaintoni verkkosivun tyyleistä. Virallista brändiohjeistoa ei ole julkaistu.',
        ],
    },
    {
        id: 'strategiat',
        blocks: [
            {
                step: 0,
                text: 'Ansaintalogiikassa on neljä osaa: tilaus, kertalisenssit, laitteet ja ilmaistuotteet, jotka tuovat uusia asiakkaita. Tilauksessa on kolme tasoa: 15, 25 ja 55 euroa kuukaudessa. Se on versiointia ja nippuhinnoittelua, ja keskimmäinen taso on merkitty suosituimmaksi. Opiskelija saa puolet pois.',
            },
            {
                step: 1,
                text: 'Kokonaisuus on arvoperusteista premium-hinnoittelua. Pro maksaa 55 euroa, kun kilpailevat tilaukset maksavat 15–30 dollaria. Hinta nojaa Kontaktin asemaan, ei kustannuksiin.',
            },
        ],
    },
    {
        id: 'operointi',
        blocks: [
            {
                step: 0,
                text: 'Hinnalla operoidaan jatkuvasti. Vuonna 2025 kampanjat seurasivat toisiaan, ja yksi soitinsarja myytiin 90 prosentin alennuksella. Nyt joulukuussa uusi omistaja myy Komplete-soitinpakettia puoleen hintaan. Samaan aikaan Pro-tilauksen hinta on noussut viidestäkymmenestä 55 euroon.',
            },
            {
                step: 1,
                text: 'Kertaostoja siis alennetaan ja tilausta kallistetaan. Asiakkaat on opetettu odottamaan alennusta: foorumeilla ostajat kertovat odottavansa seuraavaa puolen hinnan kampanjaa.',
            },
        ],
    },
    {
        id: 'kanavat',
        blocks: [
            {
                step: 0,
                text: 'Jakelukanavia on kolme. Tilausta myydään vain NI:n omassa verkkokaupassa. Kertalisenssejä ja laitteita myyvät myös soitinliikkeet, ja laitteissa välissä on joskus maahantuoja. Reitistä riippumatta kaikki ladataan samalla Native Access -latausohjelmalla. Se on yhtiön oma sovelluskauppa ja samalla koko palveluympäristö.',
            },
            {
                step: 1,
                text: 'Ulkoinen saatavuus on hyvä: kauppa on aina auki ja hinnat ovat euroissa. Suomea sivusto ei kuitenkaan puhu, eikä yritykseen voi soittaa. Sisäistä saatavuutta heikentää se, että hinnat eivät näy tilaussivulla ennen kokeilun aloittamista.',
            },
        ],
        guesses: [
            'Jakelustrategian luokittelu selektiiviseksi on oma tulkintani. NI ei kuvaa jakeluaan näillä termeillä.',
        ],
    },
    {
        id: 'omat-mediat',
        blocks: [
            {
                step: 0,
                text: 'Viestinnässä omat mediat ovat vahvin osa. Tilaussivu, blogin säveltäjähaastattelut, YouTube-kanava ja oma keskustelufoorumi tavoittavat suuren yleisön: YouTubessa on 715 000 tilaajaa ja foorumilla yli 120 000 jäsentä. Blogijutun lopussa lukija ohjataan kokeilemaan tilausta.',
            },
        ],
    },
    {
        id: 'ostetut-mediat',
        blocks: [
            {
                step: 0,
                text: 'Ostettu media on taktista. Metan mainoskirjastossa oli joulukuun alussa noin 140 NI:n mainosta Suomeen, ja kärjessä oli alennuskampanja. Lisäksi sisällöntuottajat saavat palkkion kumppanuuslinkkiensä kautta syntyneistä kaupoista.',
            },
            {
                step: 1,
                text: 'Mainokset myyvät siis alennusta, eivät brändiä. Lanseerausvideon katselumäärä on moninkertainen kanavan tilaajamäärään nähden, joten levitystä on todennäköisesti myös ostettu.',
            },
        ],
        guesses: [
            'Videoiden maksettu levitys on oma päätelmäni katselumäärien ja tilaajamäärän suhteesta. NI ei kerro mainosbudjettiaan.',
        ],
    },
    {
        id: 'ansaitut-mediat',
        blocks: [
            {
                step: 0,
                text: 'Ansaittu media on kaksiteräinen miekka. Ammattilehdet kehuvat tuotetta, mutta Trustpilotissa arvosana on 1,9, eikä NI ole vastannut kielteisiin arvioihin. Elokuun otsikoissa olivat toimiston sulkeminen ja johdon lähtö.',
            },
            {
                step: 1,
                text: 'Tästä syntyy viestinnän suurin ongelma. Omissa kanavissa toiminta jatkuu normaalisti, mutta ansaitussa mediassa puhutaan irtisanomisista. Ristiriita syö uskottavuutta.',
            },
        ],
    },
    {
        id: 'henkilosto',
        blocks: [
            {
                step: 0,
                text: 'Ihmisissä NI:n kilpailuetu on ollut osaaminen. Äänisuunnittelijat äänittävät ja rakentavat soittimet, ja juuri heidän työtään on vaikea kopioida.',
            },
            {
                step: 1,
                text: 'Henkilöstöä on kuitenkin vähennetty kolmesti seitsemässä vuodessa, ja raporttien mukaan tämän vuoden kierros vei koko asiakastuen. Palvelukolmiossa lupausten lunastaminen on siis katkolla. Arvioin, että toistuva epävarmuus heikentää myös työhyvinvointia ja motivaatiota.',
            },
        ],
        guesses: [
            'Vuoden 2026 irtisanomisten määrä perustuu lehtitietoihin ja entisten työntekijöiden kertomaan. inMusic ei ole vahvistanut lukua.',
            'Epävarmuuden vaikutus työhyvinvointiin ja motivaatioon on oma arvioni. En haastatellut yritystä.',
        ],
    },
    {
        id: 'palvelulupaus',
        blocks: [
            {
                step: 0,
                text: 'Kirjattua palvelulupausta ei ole. Markkinointi lupaa, että tilauksen voi perua milloin vain, ja se pitää. Tuen vasteaikaa ei luvata lainkaan. Asiakaspalvelu alkaa tekoälychatista, eikä puhelinpalvelua ole.',
            },
            {
                step: 1,
                text: 'Ehdotukseni palvelulupaukseksi: soundisi toimii aina, ja jos ei toimi, ihminen vastaa sinulle 24 tunnissa. Sen lunastaminen vaatii, että tuella on valtuudet ratkaista asia heti ja että vasteajat ovat julkisia.',
            },
        ],
        guesses: [
            'Palvelulupaus on oma ehdotukseni. NI ei ole julkaissut palvelulupausta.',
        ],
    },
    {
        id: 'prosessi-arvio',
        blocks: [
            {
                step: 0,
                text: 'Palveluprosessi on pitkälle automatisoitu: kokeilu, maksu, lataus ja asennus hoituvat ilman ihmistä. Asiakkaiden arvio on silti tyly. Trustpilotissa arvosana on 1,9 viidestä, ja kolme neljästä arviosta on yhden tähden. Moitteet koskevat tukea, asennusta ja laskutusta. Yhteisö paikkaa tukea: foorumilla on yli 20 000 vastattua kysymystä.',
            },
            {
                step: 1,
                text: 'Markkinointi lupaa vaivattomuutta, mutta kokemus on takkuava asennus. Laatukuilu syntyy juuri siinä. Arviot ovat toki valikoituneita, sillä tyytyväinen harvoin kirjoittaa.',
            },
        ],
    },
    {
        id: 'vastuu-kolme',
        blocks: [
            {
                step: 0,
                text: 'Vastuullisuusraporttia NI ei julkaise. Ekologisesti ohjelmistojen jakelu latauksina säästää pakkauksia ja kuljetuksia, mutta vanhojen laitteiden tuen lopettaminen tekee toimivasta laitteesta sähköromua.',
            },
            {
                step: 0,
                text: 'Sosiaalinen vastuu on vahvin alue: saavutettavuustyökalut näkövammaisille muusikoille ja koulutusalennukset. Varjopuoliakin on. Kesällä 2020 entiset työntekijät kertoivat, ettei johto ollut puuttunut rasistisiin kommentteihin sisäisissä keskusteluissa. Toimitusjohtaja pyysi anteeksi, ja yhtiö käynnisti monimuotoisuusohjelman.',
            },
            {
                step: 0,
                text: 'Taloudellisesti asiakkaiden käyttöoikeudet turvattiin maksukyvyttömyyden läpi. Kriisin taustalla olivat kuitenkin velalla rahoitetut yritysostot.',
            },
        ],
    },
    {
        id: 'vastuu-sdg',
        blocks: [
            {
                step: 0,
                text: 'YK:n kestävän kehityksen tavoitteista koulutus ja eriarvoisuuden vähentäminen toteutuvat hyvin, työhön ja ilmastoon liittyvät heikosti. Kiertotalouden liiketoimintamalleista NI:llä toteutuu selvimmin tuote palveluna.',
            },
            {
                step: 1,
                text: 'Tässä on paradoksi: tilausmalli näyttää kiertotaloudelta, mutta digitaalisessa tuotteessa se ei säästä materiaalia. Suurin vipu olisi laitteissa: korjattavuus, varaosat ja pitkä ohjelmistotuki.',
            },
        ],
        guesses: [
            'Toimenpiteiden kytkentä YK:n tavoitteisiin ja kiertotalouden malleihin on oma tulkintani. NI ei raportoi niiden mukaan.',
        ],
    },
    {
        id: 'analyysi-tutka',
        blocks: [
            {
                step: 0,
                text: 'Sitten oma analyysini. Pisteytin kilpailukeinot yhdestä viiteen. Tuote saa 4,5. Saatavuus, viestintä ja palveluympäristö saavat 3,5. Hinta jää kolmoseen, koska Pro on vertailun kallein ja alennuksia on jatkuvasti. Ihmiset ja prosessit saavat vain kakkosen.',
            },
            {
                step: 1,
                text: 'Katkoviiva näyttää tason, jolle uskon NI:n pääsevän ehdotuksillani. Suurin harppaus on mahdollinen juuri heikoimmissa kohdissa.',
            },
            {
                step: 2,
                text: 'Väitteeni siis pitää. Tuote saa aloittamaan tilauksen, mutta tilausmallissa tulot syntyvät vasta, kun asiakas maksaa kuukaudesta toiseen. Siihen vaikuttavat hinta, ihmiset ja prosessit.',
            },
        ],
        guesses: [
            'Pisteet ovat oma arvioni tässä esityksessä esitetyn aineiston perusteella, eivät mitattua tietoa.',
        ],
    },
    {
        id: 'suositukset',
        blocks: [
            {
                step: 0,
                text: 'Ehdotan viittä toimea. Palauta ihminen tukeen ja lupaa julkinen vasteaika. Tee tilauksesta vuokrasta omaksi -malli, jossa tilaaja saa vuosittain jotain pysyvää. Tuo hinnat näkyviin ja palkitse pitkäaikainen tilaaja kampanja-alen sijaan. Viesti omistajanvaihdoksesta yhdellä rehellisellä äänellä. Tee vastuullisuus näkyväksi korjauspalvelulla ja ensimmäisellä raportilla.',
            },
            {
                step: 1,
                text: 'Kaikkia viittä yhdistää luottamus. Tuote on sen jo ansainnut, ja palvelun pitää ansaita se takaisin.',
            },
        ],
    },
    {
        id: 'reflektointi',
        blocks: [
            {
                step: 0,
                text: 'Tein työn yksin. Opin, että yksi heikko kilpailukeino voi mitätöidä vahvan tuotteen. Opin myös lähdekritiikkiä, sillä yrityksen oma viestintä ja riippumattomat lähteet kertoivat eri tarinan. Seuraavalla kerralla haastattelisin tilaajaa.',
            },
            {
                step: 0,
                text: 'Käytin tekoälyä tiedonhakuun, kuvakaappauksiin, esityksen ohjelmointiin ja käsikirjoituksen luonnosteluun. Valinnat ja tarkistukset tein itse, eikä tekoälyä ole käytetty lähteenä.',
            },
        ],
    },
    {
        id: 'kiitos',
        blocks: [
            {
                step: 0,
                text: 'Kiitos! Tuote saa asiakkaan aloittamaan tilauksen, mutta hinta ja palvelu ratkaisevat, jatkuuko se. Lähteet ja tarkentavat liitediat ovat esityksen lopussa.',
            },
        ],
    },
];

export const scriptsBySlide: Record<string, SlideScript> = Object.fromEntries(
    slideScripts.map((script) => [script.id, script]),
);
