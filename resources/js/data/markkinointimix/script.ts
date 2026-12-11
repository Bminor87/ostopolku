import type { SlideScript } from '@/components/deck/types';

/**
 * The spoken script of the presentation, slide by slide. Each block is
 * spoken during the reveal step it names, so the script page, the
 * downloadable document and the presenter view all stay in step with the
 * slides.
 *
 * The script assumes listeners who have never heard of the company or of
 * music software, so every product name is explained when it first comes up.
 */
export const slideScripts: SlideScript[] = [
    {
        id: 'kansi',
        blocks: [
            {
                step: 0,
                text: 'Hei kaikki! Olen Jesse Hellman. Aiheeni on saksalainen yritys Native Instruments ja sen tilauspalvelu NI 360. Yritys ei varmasti ole kaikille tuttu, joten aloitan perusasioista.',
            },
            {
                step: 0,
                text: 'Suuri osa nykyisestä musiikista tehdään tietokoneella. Kun elokuvassa soi sinfoniaorkesteri, sen on voinut soittaa yksi ihminen koskettimistolla. Äänet tulevat ohjelmistosoittimesta. Se on tietokoneohjelma, johon oikean soittimen jokainen ääni on äänitetty valmiiksi.',
            },
            {
                step: 0,
                text: 'Native Instruments tekee näitä ohjelmistosoittimia. NI 360 on ikään kuin musiikintekijän Netflix: kuukausimaksulla saa käyttöönsä koko soitinvalikoiman. Tänään käyn läpi, miten yritys käyttää markkinoinnin seitsemää kilpailukeinoa ja missä se mielestäni onnistuu ja horjuu.',
            },
        ],
        guesses: [
            'Johdannon taustatieto musiikin tekemisestä tietokoneella on omaa alan tuntemustani, ei lähteistä poimittua.',
        ],
    },
    {
        id: 'kehys',
        blocks: [
            {
                step: 0,
                text: 'Ensin lyhyesti teoria. Markkinointimix tarkoittaa kilpailukeinojen kokonaisuutta, jolla yritys vaikuttaa asiakkaisiinsa. Tunnetuin malli on neljä P:tä. Nimi tulee englannin sanoista product, price, place ja promotion, eli tuote, hinta, saatavuus ja viestintä.',
            },
            {
                step: 1,
                text: 'Palveluissa neljä ei riitä. Mukaan otetaan kolme P:tä lisää: ihmiset eli people, prosessit eli processes ja palveluympäristö eli physical evidence. Tilaus on palvelu, joten tarvitsen kaikki seitsemän.',
            },
            {
                step: 2,
                text: 'Etenen tehtävänannon järjestyksessä näiden kymmenen kohdan kautta. Viimeisenä on oma analyysini.',
            },
            {
                step: 3,
                text: 'Pitäkää mielessä tämä väite, sillä palaan siihen lopussa. Native Instrumentsin tuote on niin hyvä, että se saa asiakkaan aloittamaan tilauksen. Se, jatkaako hän tilausta, riippuu kuitenkin hinnasta ja palvelusta eli ihmisistä ja prosesseista. Väitän, että juuri ne ovat yhtiön heikoimmat kilpailukeinot.',
            },
        ],
    },
    {
        id: 'yritys',
        blocks: [
            {
                step: 0,
                text: 'Native Instruments on berliiniläinen yritys, joka on tehnyt musiikin tekemisen ohjelmistoja ja laitteita kolmekymmentä vuotta. Pieni se ei ole: rekisteröityneitä käyttäjiä on uuden omistajan mukaan yli 25 miljoonaa.',
            },
            {
                step: 1,
                text: 'Viime vuodet ovat olleet myrskyisiä. Tilauspalvelu NI 360 esiteltiin toukokuussa 2024. Tammikuussa 2026 yhtiö hakeutui maksukyvyttömyysmenettelyyn, eli se ei enää selvinnyt veloistaan. Toukokuussa yhdysvaltalainen soitinalan konserni inMusic sopi sen ostamisesta.',
            },
            {
                step: 2,
                text: 'Kauppa astui voimaan heinäkuussa. Elokuussa uutisoitiin Britannian toimiston sulkemisesta ja noin sadasta irtisanotusta. Tätä lukua uusi omistaja ei ole vahvistanut.',
            },
            {
                step: 3,
                text: 'Tämä tausta on tärkeä. Analysoin markkinointimixiä yrityksessä, joka käy parhaillaan läpi historiansa suurinta muutosta, ja se näkyy jokaisessa kilpailukeinossa.',
            },
        ],
    },
    {
        id: 'tarjooma',
        blocks: [
            {
                step: 0,
                text: 'Tarjoomaa kuvataan kahdella käsitteellä. Lajitelma tarkoittaa kaikkia yrityksen tuoteryhmiä. Valikoima tarkoittaa vaihtoehtojen määrää yhden tuoteryhmän sisällä.',
            },
            {
                step: 1,
                text: 'Ensimmäinen tuoteryhmä on ohjelmistot. Laskin verkkokaupasta yli seitsemänsataa ohjelmistosoitinta flyygeleistä syntetisaattoreihin. Lisäksi on efektejä, jotka muokkaavat ääntä, ja valmiita äänipaketteja. Komplete on paketti, jossa näitä myydään isona nippuna.',
            },
            {
                step: 2,
                text: 'Toinen ryhmä on laitteet: koskettimistot, rumpukoneet ja DJ-ohjaimet. Ne kytketään tietokoneeseen, ja niillä ohjelmistoja soitetaan. Laitteita on vain kolmetoista.',
            },
            {
                step: 3,
                text: 'Kolmas ryhmä on palvelut. Tärkein on NI 360 -tilaus. Tähän kuuluu myös Native Access. Se on latausohjelma, jolla kaikki NI:n tuotteet asennetaan, vähän kuin puhelimen sovelluskauppa.',
            },
            {
                step: 4,
                text: 'Lajitelma on siis kapea, mutta valikoima poikkeuksellisen syvä. Huomatkaa, että soittimista suurin osa on muiden yritysten tekemiä. NI myy ennen kaikkea alustaa, jolle muut rakentavat, samaan tapaan kuin pelikonsolin valmistaja.',
            },
        ],
        guesses: [
            'Tuotteiden lukumäärät ovat omaa laskentaani NI:n verkkokaupan tuotelistoista 6.12.2026. NI ei julkaise niitä itse.',
        ],
    },
    {
        id: 'tuote-360',
        blocks: [
            {
                step: 0,
                text: 'Tarkennetaan tilaukseen. Tuotetta voi tarkastella kolmena kerroksena, ja rakentaminen aloitetaan aina ytimestä.',
            },
            {
                step: 1,
                text: 'Ydinhyöty ei ole ohjelmisto vaan lopputulos: ammattilaiselta kuulostava musiikki ilman suurta kertainvestointia.',
            },
            {
                step: 2,
                text: 'Perustuote on se, mitä tilaaja konkreettisesti saa. Kalleimmalla Pro-tasolla se on yli 150 pluginia. Plugin tarkoittaa lisäosaa eli soitinta tai efektiä, joka toimii musiikintekoohjelman sisällä. Mukana on myös Kontakt, josta kerron kohta lisää.',
            },
            {
                step: 3,
                text: 'Laajennettu tuote tuo lisäarvon: kahden viikon ilmainen kokeilu, asennus kolmelle koneelle sekä tuki ja käyttäjäyhteisö.',
            },
            {
                step: 4,
                text: 'Sitten palvelutuotteen tärkein piirre: omistusoikeus ei siirry. Kun tilaus päättyy, soittimet lakkaavat toimimasta, aivan kuin sarjat katoavat, kun suoratoistopalvelun tilaus loppuu. Sisältökin voi muuttua: yhden myydyn brändin tuotteet poistuivat uusilta tilaajilta elokuussa.',
            },
        ],
    },
    {
        id: 'erottautuminen',
        blocks: [
            {
                step: 0,
                text: 'Mitä tarvetta tilaus tyydyttää? Ensimmäisessä tehtävässä loin asiakaspersoonan, elokuvasäveltäjä Aleksin. Hän tarvitsee laajan ja ajan tasalla olevan soitinvalikoiman heti, ilman tuhansien eurojen kertaostoa.',
            },
            {
                step: 1,
                text: 'Kilpailevia tilauspalveluja on useita. Vertailussa näkyy kaksi asiaa: NI 360 Pro on selvästi kallein, ja sisältöä on muillakin satoja tai tuhansia tuotteita.',
            },
            {
                step: 2,
                text: 'NI erottuu Kontaktilla. Se on ohjelma, jonka sisällä satojen muiden valmistajien soittimet toimivat, ja alan lehti pitää sitä standardina. Heikkous on omistus: taulukon kahdella kilpailijalla tilaaja saa joka vuosi tuotteita omakseen, NI:llä ei mitään.',
            },
            {
                step: 3,
                text: 'Elinkaarella tulkitsen tilanteen näin: Kontakt on kypsä tuote, mutta NI 360 on vasta kasvuvaiheessa. Sen pitää vielä todistaa arvonsa.',
            },
        ],
        guesses: [
            'Sijoittelu tuotteen elinkaarelle on oma tulkintani julkaisuhistorian perusteella. Myyntilukuja ei ole julkaistu.',
        ],
    },
    {
        id: 'brandi-identiteetti',
        blocks: [
            {
                step: 0,
                text: 'Siirrytään brändiin. Brändi on mielikuva, joka syntyy asiakkaan päässä. Logo, värit ja slogan ovat vain sen tunnisteita. Kuvassa on NI:n etusivu joulukuun alusta.',
            },
            {
                step: 1,
                text: 'Logo uudistettiin vuonna 2023: pelkistetty NI-kirjainyhdistelmä ja yrityksen nimi suuraakkosin.',
            },
            {
                step: 2,
                text: 'Brändivärit ovat musta, valkoinen ja harmaa. Tämä on oma havaintoni, sillä brändiohjeistoa NI ei ole julkaissut.',
            },
            {
                step: 3,
                text: 'Virallista slogania en löytänyt. Pääotsikoissa puhutaan äänen tulevaisuuden tutkimisesta ja polusta ensimmäisestä kipinästä viimeiseen silaukseen.',
            },
            {
                step: 4,
                text: 'Äänensävy on sinutteleva, kannustava ja lyhytlauseinen. Brändi puhuu tekijälle tämän omasta musiikista, ei tekniikasta.',
            },
        ],
        guesses: [
            'Brändivärit ovat oma havaintoni verkkosivun tyyleistä. Virallista brändiohjeistoa ei ole julkaistu.',
        ],
    },
    {
        id: 'brandi-maine',
        blocks: [
            {
                step: 0,
                text: 'Tunnisteet ovat kuitenkin vasta pintaa. Olennaista on, millainen mielikuva asiakkaalla on.',
            },
            {
                step: 1,
                text: 'Brändiarkkitehtuuri on selkeä: yksi yritysbrändi ja sen alla tuotebrändit. Komplete on soitinpaketti, Kontakt soitinalusta, Maschine rumpukone ja Traktor DJ-laitteisto.',
            },
            {
                step: 2,
                text: 'Tuotebrändien maine on erinomainen: ammattilehti Sound On Sound palkitsi Kontaktin tänä vuonna vuoden ohjelmistosoittimena. Yritysbrändiä taas ovat murentaneet vaikealukuisena pidetty logouudistus, maksukyvyttömyys ja irtisanomiset. Arviosivusto Trustpilotissa asiakkaiden antama arvosana on 1,9 viidestä.',
            },
            {
                step: 3,
                text: 'Johtopäätökseni on, että tuotteet kantavat ja yritys horjuu. Brändi on lupaus, ja lupaus punnitaan palvelussa. Siihen palaan pian.',
            },
        ],
    },
    {
        id: 'ansainta',
        blocks: [
            {
                step: 0,
                text: 'Sitten hinta. Se on markkinointimixin ainoa osa, joka tuo yritykseen rahaa. Native Instrumentsilla tunnistan neljä rahavirtaa.',
            },
            {
                step: 1,
                text: 'Ensimmäinen on tilaajamalli eli NI 360. Se maksaa tasosta riippuen 15, 25 tai 55 euroa kuukaudessa ja tuo toistuvaa, ennustettavaa tuloa.',
            },
            {
                step: 2,
                text: 'Toinen on lisensointi eli perinteinen kertaosto. Komplete-soitinpaketti maksaa versiosta riippuen 99 eurosta lähes kahteentuhanteen euroon, ja uusista versioista maksetaan erikseen.',
            },
            {
                step: 3,
                text: 'Kolmas on tavaran myynti eli laitteet: koskettimistot, rumpukoneet ja DJ-ohjaimet.',
            },
            {
                step: 4,
                text: 'Neljäs on freemium ja alusta. Ilmaiset soittimet houkuttelevat käyttäjän sisään, ja muiden valmistajien soittimia myydään NI:n kaupassa. Oma huomioni: tilaus tasaa kassavirtaa, mutta se kilpailee yhtiön omien kertaostojen kanssa.',
            },
        ],
    },
    {
        id: 'strategiat',
        blocks: [
            {
                step: 0,
                text: 'Millä strategioilla hinnat on asetettu? Aloitetaan tilauksen kolmesta tasosta.',
            },
            {
                step: 1,
                text: 'Tämä on versiointia: hyvä, parempi ja paras. Keskimmäinen taso on merkitty suosituimmaksi, mikä ohjaa valintaa. Samalla kyse on nippuhinnoittelusta, koska yli 150 tuotetta saa yhdellä hinnalla.',
            },
            {
                step: 2,
                text: 'Hintaporrastusta on monenlaista. Opiskelija saa puolet pois, ja vuositilauksen saa kymmenen kuukauden hinnalla. Kertaostoissa käytetään psykologisia ysihintoja.',
            },
            {
                step: 3,
                text: 'Kokonaisuutena hinnoittelu on arvo- ja imagoperusteista. Pro maksaa 55 euroa, kun kilpailevat tilaukset maksavat 15–30 dollaria. Hinta nojaa Kontaktin asemaan, ei kustannuksiin.',
            },
        ],
    },
    {
        id: 'operointi',
        blocks: [
            {
                step: 0,
                text: 'Strategia on yksi asia, arki toinen. Hinnalla operointi tarkoittaa tilapäisiä hinnanmuutoksia, ja niitä NI tekee paljon.',
            },
            {
                step: 1,
                text: 'Vuonna 2025 kampanjat seurasivat toisiaan: kesällä alennusmyynti, jossa yksi soitinsarja lähti 90 prosentin alennuksella, Black Fridayna tilaus vuodeksi yhdeksän kuukauden hinnalla ja joulukuussa ilmaislahjoja.',
            },
            {
                step: 2,
                text: 'Kesällä 2026, kesken maksukyvyttömyyden, alennus oli enää 30 prosenttia. Nyt joulukuussa uusi omistaja myy Komplete-pakettia ensimmäistä kertaa puoleen hintaan.',
            },
            {
                step: 3,
                text: 'Samaan aikaan Pro-tilauksen hintaa on nostettu viidestäkymmenestä 55 euroon. Kertaostoja siis alennetaan ja tilausta kallistetaan.',
            },
            {
                step: 4,
                text: 'Kurssimateriaali varoittaa opettamasta asiakkaita ostamaan vain alennuksesta. Juuri niin on käynyt. Keskustelufoorumeilla ostajat kertovat odottavansa seuraavaa puolen hinnan kampanjaa.',
            },
        ],
    },
    {
        id: 'kanavat',
        blocks: [
            {
                step: 0,
                text: 'Saatavuus tarkoittaa, että tuote on asiakkaan ulottuvilla. Katsotaan ensin jakelukanavat.',
            },
            {
                step: 1,
                text: 'Suora kanava on NI:n oma verkkokauppa. NI 360 -tilausta myydään vain sitä kautta, ilman välikäsiä.',
            },
            {
                step: 2,
                text: 'Kertaostoja ja laitteita myyvät myös soitinliikkeet, kuten saksalainen verkkokauppa Thomann ja helsinkiläinen DLX Music. Tämä on yksiportainen kanava.',
            },
            {
                step: 3,
                text: 'Laitteissa väliin tulee joissakin maissa vielä jakelija. Ostopaikasta riippumatta ohjelmistot kuitenkin ladataan samalla Native Access -latausohjelmalla.',
            },
            {
                step: 4,
                text: 'Jakelu on tulkintani mukaan selektiivistä, eli mukana on vain alan erikoisliikkeitä. Kivijalkaverkosto on ohut: NI:n jälleenmyyjähaku löytää Suomesta kaksi liikettä.',
            },
        ],
        guesses: [
            'Jakelustrategian luokittelu selektiiviseksi on oma tulkintani. NI ei kuvaa jakeluaan näillä termeillä.',
        ],
    },
    {
        id: 'saatavuus',
        blocks: [
            {
                step: 0,
                text: 'Saatavuus jaetaan ulkoiseen ja sisäiseen. Koska omia myymälöitä ei ole, arvioin verkkokauppaa.',
            },
            {
                step: 1,
                text: 'Ulkoinen saatavuus kertoo, löytääkö asiakas perille. Kauppa on aina auki, toimitus on välitön ja hinnat ovat euroissa. Suomea sivusto ei kuitenkaan puhu, eikä yritykseen voi soittaa.',
            },
            {
                step: 2,
                text: 'Sisäinen saatavuus kertoo, onko asiointi perillä vaivatonta. Tasovertailu on selkeä, mutta hinnat eivät näy ennen kokeilun aloittamista. Lisäksi Pro-tason soittimet vievät jopa teratavun levytilaa, eli enemmän kuin monessa kannettavassa on.',
            },
            {
                step: 3,
                text: 'Tiivistän näin: ovi on aina auki, mutta opasteet ovat englanniksi ja hintalappu on piilossa.',
            },
        ],
    },
    {
        id: 'viestinta-muodot',
        blocks: [
            {
                step: 0,
                text: 'Markkinointiviestinnässä käyn ensin läpi viestinnän muodot ja sen jälkeen mediat esimerkkeineen.',
            },
            {
                step: 1,
                text: 'Mainontaa on paljon: Facebookin ja Instagramin julkisessa mainoskirjastossa oli joulukuun alussa noin 140 aktiivista NI:n mainosta Suomeen. Myynninedistämistä ovat kampanjat ja ilmainen kokeilu. Henkilökohtaista myyntityötä ei juuri ole.',
            },
            {
                step: 2,
                text: 'Tiedotus on hiljentynyt, sillä uusin lehdistötiedote on heinäkuulta. Suoramarkkinointi toimii: uutiskirje, muistutusviesti ennen kokeilun loppua ja ilmoitukset latausohjelmassa.',
            },
            {
                step: 3,
                text: 'Sisältömarkkinointi ja vaikuttajamarkkinointi ovat vahvoja. Sen sijaan televisiosta, radiosta, ulkomainonnasta tai suomenkielisestä viestinnästä en löytänyt näyttöä.',
            },
        ],
        guesses: [
            'Se, ettei NI käytä televisiota, radiota, ulkomainontaa tai printtiä, on päätelmä siitä, ettei näyttöä löytynyt.',
        ],
    },
    {
        id: 'omat-mediat',
        blocks: [
            {
                step: 0,
                text: 'Omat mediat ovat kanavia, joita yritys hallitsee itse.',
            },
            {
                step: 1,
                text: 'Tässä neljä esimerkkiä: tilaussivu, blogin säveltäjähaastattelu, YouTube-kanava ja oma keskustelufoorumi. Blogijutun lopussa lukija ohjataan kokeilemaan tilausta.',
            },
            {
                step: 2,
                text: 'Yleisöt ovat suuria: YouTubessa on 715 000 tilaajaa ja foorumilla yli 120 000 jäsentä. Omat mediat ovat mielestäni NI:n viestinnän vahvin osa.',
            },
        ],
    },
    {
        id: 'ostetut-mediat',
        blocks: [
            {
                step: 0,
                text: 'Ostetuissa medioissa näkyvyydestä maksetaan. Kuvassa on Metan mainoskirjasto, jossa NI:n mainokset koskevat lähes yksinomaan joulukuun alennuskampanjaa.',
            },
            {
                step: 1,
                text: 'Toinen ostettu kanava ovat sisällöntuottajat. Tubettajan videon kuvauksessa on kumppanuuslinkki, ja NI maksaa palkkion jokaisesta sen kautta syntyneestä kaupasta.',
            },
            {
                step: 2,
                text: 'Ostettu media on siis taktista: se myy alennusta eikä rakenna brändiä. Lisäksi lanseerausvideoiden katselumäärät ovat moninkertaiset tilaajamäärään nähden, joten levitystä on todennäköisesti ostettu.',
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
                text: 'Ansaittu media on julkisuutta, jota ei voi ostaa. Ammattilehden arvio Kontaktin uusimmasta versiosta on kiittävä.',
            },
            {
                step: 1,
                text: 'Asiakkaiden arviot ovat toista maata: Trustpilotissa arvosana on 1,9, eikä NI ole vastannut kielteisiin arvioihin. Elokuussa otsikoissa olivat toimiston sulkeminen ja johdon lähtö.',
            },
            {
                step: 2,
                text: 'Ansaittu media on NI:lle kaksiteräinen miekka. Se kehuu tuotetta ja moittii yritystä.',
            },
        ],
    },
    {
        id: 'mediakartta',
        blocks: [
            {
                step: 0,
                text: 'Kootaan mediat yhdelle kartalle.',
            },
            {
                step: 1,
                text: 'Omia medioita ovat verkkosivu, blogi, somekanavat, uutiskirje ja latausohjelma.',
            },
            {
                step: 2,
                text: 'Ostettuja ovat somemainonta, kumppanuuslinkit ja maksettu videolevitys.',
            },
            {
                step: 3,
                text: 'Ansaittuja ovat lehtiarviot, palkinnot, asiakasarviot ja uutiset. Soitinliikkeiden sivuilta löysin ainoan suomenkielisen NI-sisällön.',
            },
            {
                step: 4,
                text: 'Ongelma on integroinnissa. Omissa kanavissa toiminta jatkuu normaalisti, mutta ansaitussa mediassa puhutaan irtisanomisista. Ristiriitaiset viestit syövät uskottavuutta.',
            },
        ],
    },
    {
        id: 'ymparisto',
        blocks: [
            {
                step: 0,
                text: 'Sitten palvelun kolme P:tä. Palveluympäristö on kaikki, mitä asiakas näkee asioidessaan. NI:llä se on kokonaan digitaalinen. Tilaussivu on ikään kuin myymälä.',
            },
            {
                step: 1,
                text: 'Latausohjelma Native Access taas on varasto ja tiski: sieltä tilaaja lataa ja päivittää kaiken.',
            },
            {
                step: 2,
                text: 'Asiakas on huomioitu ilmeessä ja saavutettavuudessa. Apuohjelma lukee laitteen toiminnot ääneen näkövammaiselle muusikolle. Heikkous on, että kivijalkaa ei ole: jos latausohjelma ei toimi, koko palveluympäristö on kiinni.',
            },
        ],
    },
    {
        id: 'henkilosto',
        blocks: [
            {
                step: 0,
                text: 'Henkilöstöä kuvaa palvelukolmio. Sen kärjissä ovat yritys, henkilöstö ja asiakkaat.',
            },
            {
                step: 1,
                text: 'Ulkoinen markkinointi antaa lupaukset. Sisäinen markkinointi mahdollistaa ne. Vuorovaikutus henkilöstön ja asiakkaan välillä lunastaa ne.',
            },
            {
                step: 2,
                text: 'NI:n kilpailuetu on ollut osaamisessa. Äänisuunnittelijat äänittävät ja rakentavat soittimet, ja juuri heidän työtään on vaikea kopioida.',
            },
            {
                step: 3,
                text: 'Henkilöstöä on kuitenkin vähennetty kolmesti seitsemässä vuodessa. Vuonna 2019 lähti viidennes henkilöstöstä, ja raporttien mukaan tämän vuoden kierros vei myös koko asiakastuen. Kolmion alasivu eli lupausten lunastaminen on siis katkolla.',
            },
        ],
        guesses: [
            'Vuoden 2026 irtisanomisten määrä perustuu lehtitietoihin ja entisten työntekijöiden kertomaan. inMusic ei ole vahvistanut lukua.',
        ],
    },
    {
        id: 'sisainen',
        blocks: [
            {
                step: 0,
                text: 'Sisäisellä markkinoinnilla on neljä keinoa. En haastatellut yritystä, joten erotan dialla tiedon ja oman arvioni.',
            },
            {
                step: 1,
                text: 'Tiedotus: toimitusjohtaja kiitti henkilöstöä julkisessa kirjeessä kesken kriisin. Arvioin, että kriisissä osa tiedosta kuultiin silti ensin mediasta.',
            },
            {
                step: 2,
                text: 'Koulutus: vuonna 2020 kaikille tuli pakollinen koulutus tiedostamattomista ennakkoluuloista. Arvioin, että uuden omistajan tuessa tuoteosaaminen pitää rakentaa uudelleen.',
            },
            {
                step: 3,
                text: 'Kannustus: etuina ovat ilmaiset ohjelmistot ja alennetut laitteet. Arvioni on, että motivaatio syntyy enemmän musiikista kuin palkasta.',
            },
            {
                step: 4,
                text: 'Yhteishenki ja hyvinvointi: arvoissa puhutaan yhtenäisyydestä. Arvioin, että toistuva epävarmuus heikentää työhyvinvointia, ja se näkyy asiakkaalle hitaampana palveluna.',
            },
        ],
        guesses: [
            'Tiedotus: arvio sisäisistä kanavista (intranet, pikaviestimet, kokoukset) ja siitä, että osa tiedosta tuli median kautta.',
            'Koulutus: arvio tuotekoulutuksesta ja siitä, että keskitetyssä tuessa osaaminen pitää rakentaa uudelleen.',
            'Kannustus: arvio palkkatasosta ja motivaation lähteistä.',
            'Yhteishenki ja hyvinvointi: arvio epävarmuuden vaikutuksesta työhyvinvointiin ja palvelun laatuun.',
        ],
    },
    {
        id: 'palvelulupaus',
        blocks: [
            {
                step: 0,
                text: 'Palvelulupaus kertoo, millaista palvelua asiakas voi odottaa.',
            },
            {
                step: 1,
                text: 'Kirjattua palvelulupausta NI:llä ei ole, mutta markkinoinnissa luvataan kolme asiaa. Tilauksen voi perua milloin vain, ja se pitää. Omien kappaleiden luvataan pysyvän tallessa, mutta ratkaisua vasta kehitetään. Tuen vasteaikaa ei luvata lainkaan.',
            },
            {
                step: 2,
                text: 'Asiakaspalvelu alkaa tekoälychatista, joka tekee tarvittaessa tukipyynnön asiantuntijalle. Rinnalla ovat tietopankki ja keskustelufoorumi. Puhelinpalvelua ei ole.',
            },
            {
                step: 3,
                text: 'Ehdotukseni palvelulupaukseksi on tämä: soundisi toimii aina, ja jos ei toimi, ihminen vastaa sinulle 24 tunnissa. Henkilöstö voi lunastaa sen, jos tuella on valtuudet ratkaista asia heti ja vasteajat ovat julkisia.',
            },
        ],
        guesses: [
            'Palvelulupaus on oma ehdotukseni. NI ei ole julkaissut palvelulupausta.',
        ],
    },
    {
        id: 'prosessi',
        blocks: [
            {
                step: 0,
                text: 'Prosessit kuvaan palvelumallina, jossa on kuusi vaihetta löytämisestä perumiseen.',
            },
            {
                step: 1,
                text: 'Ylimmällä rivillä on asiakkaan toiminta kokeilun aloittamisesta perumiseen.',
            },
            {
                step: 2,
                text: 'Toisella rivillä on se, minkä asiakas näkee: tilaussivu, ilmainen kokeilu, latausohjelma ja itse soittimet.',
            },
            {
                step: 3,
                text: 'Katkoviivan alla on näkymätön toiminta, kuten automaattinen laskutus, ja alimpana ovat tukikanavat.',
            },
            {
                step: 4,
                text: 'Prosessi on pitkälle automatisoitu, mikä on tehokasta. Se katkeaa kuitenkin useimmin asennuksessa ja laskutuksessa. Juuri niissä asiakas tarvitsisi ihmistä.',
            },
        ],
    },
    {
        id: 'prosessi-arvio',
        blocks: [
            {
                step: 0,
                text: 'Miten asiakkaat arvioivat prosessia? Trustpilotissa arvosana on 1,9 viidestä, ja kolme neljästä arviosta on yhden tähden.',
            },
            {
                step: 1,
                text: 'Moitteet koskevat hidasta tai tekoälyn varassa olevaa tukea, asennusongelmia ja laskutusta. Kiitosta saavat soittimien laatu ja se, että asia ratkeaa nopeasti silloin, kun ihminen vastaa.',
            },
            {
                step: 2,
                text: 'Yhteisö paikkaa tukea: NI:n keskustelufoorumilla on yli 20 000 vastattua kysymystä.',
            },
            {
                step: 3,
                text: 'Laatu on odotusten ja kokemusten erotus. Markkinointi lupaa vaivattomuutta, mutta kokemus on takkuava asennus. On silti reilua sanoa, että arviot ovat valikoituneita, sillä tyytyväinen harvoin kirjoittaa.',
            },
        ],
    },
    {
        id: 'vastuu-kolme',
        blocks: [
            {
                step: 0,
                text: 'Vastuullisuutta tarkastelen ensin kolmesta näkökulmasta. Lähtötieto on niukka: NI ei julkaise vastuullisuusraporttia, eikä sen uusi omistajakaan.',
            },
            {
                step: 1,
                text: 'Ekologinen vastuu: ohjelmistot toimitetaan latauksina, mikä säästää pakkauksia ja kuljetuksia. Vanhojen laitteiden tuki ja korjaus on kuitenkin lopetettu. Silloin toimivasta laitteesta tulee sähköromua.',
            },
            {
                step: 2,
                text: 'Sosiaalinen vastuu on vahvin alue: saavutettavuustyökalut näkövammaisille, koulutusalennukset ja lahjoitukset kansalaisoikeusjärjestölle ja tyttöjen musiikkikoulutukseen.',
            },
            {
                step: 2,
                text: 'Varjopuoliakin on. Kesällä 2020 entiset työntekijät kertoivat LinkedInissä, että johto oli sivuuttanut mustien työntekijöiden varoitukset eräästä mainoskampanjasta eikä puuttunut rasistisiin kommentteihin sisäisissä keskusteluissa. Toimitusjohtaja pyysi anteeksi, ja yhtiö käynnisti monimuotoisuusohjelman sadantuhannen euron budjetilla. Toinen varjopuoli ovat toistuvat irtisanomiset.',
            },
            {
                step: 3,
                text: 'Taloudellinen vastuu: toiminta ja asiakkaiden käyttöoikeudet turvattiin maksukyvyttömyyden läpi. Kriisin taustalla olivat kuitenkin velalla rahoitetut yritysostot: velkaa oli vuoden 2023 lopussa noin 250 miljoonaa puntaa.',
            },
        ],
    },
    {
        id: 'vastuu-sdg',
        blocks: [
            {
                step: 0,
                text: 'Toinen jaottelu ovat YK:n kestävän kehityksen tavoitteet.',
            },
            {
                step: 1,
                text: 'Valitsin kuusi tavoitetta. Koulutus ja eriarvoisuuden vähentäminen toteutuvat hyvin. Työhön ja ilmastoon liittyvät tavoitteet toteutuvat heikosti. Luokittelu on omani, sillä NI ei raportoi näiden mukaan.',
            },
            {
                step: 2,
                text: 'Kiertotaloudessa kulutus perustuu omistamisen sijasta palvelujen käyttämiseen. Sitran viidestä liiketoimintamallista NI:llä toteutuu selvimmin tuote palveluna.',
            },
            {
                step: 3,
                text: 'Tässä on paradoksi. Tilausmalli näyttää kiertotaloudelta, mutta digitaalisessa tuotteessa se ei säästä materiaalia. Suurin vipu olisi laitteissa: korjattavuus, varaosat ja pitkä ohjelmistotuki.',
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
                text: 'Sitten oma analyysini. Pisteytin jokaisen kilpailukeinon asteikolla yhdestä viiteen.',
            },
            {
                step: 1,
                text: 'Kuvio on vino. Tuote saa 4,5. Saatavuus, viestintä ja ympäristö saavat 3,5. Hinta jää kolmoseen, koska Pro on vertailun kallein ja alennuksia on jatkuvasti. Ihmiset ja prosessit saavat vain kakkosen.',
            },
            {
                step: 2,
                text: 'Katkoviiva näyttää tason, jolle uskon NI:n pääsevän kohta esittämilläni toimilla. Suurin harppaus on mahdollinen juuri heikoimmissa kohdissa.',
            },
            {
                step: 3,
                text: 'Alun väitteeni siis pitää. Tuote saa asiakkaan aloittamaan tilauksen, mutta jatkaminen riippuu hinnasta, ihmisistä ja prosesseista, ja juuri ne saivat heikoimmat pisteet. Tilausmallissa tulot syntyvät vasta, kun asiakas maksaa kuukaudesta toiseen.',
            },
        ],
        guesses: [
            'Pisteet ovat oma arvioni tässä esityksessä esitetyn aineiston perusteella, eivät mitattua tietoa.',
        ],
    },
    {
        id: 'analyysi-taulukko',
        blocks: [
            {
                step: 0,
                text: 'Tässä sama kilpailukeino kerrallaan: mikä onnistuu ja mitä kehittäisin. En lue taulukkoa läpi, vaan nostan jokaisesta ryhmästä tärkeimmän.',
            },
            {
                step: 1,
                text: 'Tuotteessa, brändissä ja hinnassa toistuu sama asia: tuote on huippua, mutta tilaajalle ei jää mitään pysyvää, ja alennuskierre ja piilotetut hinnat syövät luottamusta.',
            },
            {
                step: 2,
                text: 'Saatavuudessa, viestinnässä ja palveluympäristössä perusta on kunnossa. Puutteita ovat suomen kieli, uutisten kanssa ristiriitainen tarina ja hauras latausohjelma.',
            },
            {
                step: 3,
                text: 'Ihmisissä ja prosesseissa on suurin korjattava: tukea on karsittu, ja asennus ja laskutus kompastuvat. Vastuullisuudessa saavutettavuus on ansio, mutta raportointi puuttuu.',
            },
        ],
    },
    {
        id: 'suositukset',
        blocks: [
            {
                step: 0,
                text: 'Tiivistän kehitystarpeet viiteen ehdotukseen.',
            },
            {
                step: 1,
                text: 'Yksi: palauta ihminen tukeen ja lupaa julkinen vasteaika. Kaksi: tee tilauksesta vuokrasta omaksi -malli, jossa tilaaja saa vuosittain jotain pysyvää, kuten kilpailijoilla.',
            },
            {
                step: 2,
                text: 'Kolme: tuo hinnat näkyviin ja palkitse pitkäaikainen tilaaja kampanja-alen sijaan. Neljä: viesti omistajanvaihdoksesta yhdellä rehellisellä äänellä kaikissa kanavissa.',
            },
            {
                step: 3,
                text: 'Viisi: tee vastuullisuus näkyväksi korjauspalvelulla ja ensimmäisellä raportilla. Kaikkia viittä yhdistää luottamus. Tuote on sen jo ansainnut, ja palvelun pitää ansaita se takaisin.',
            },
        ],
    },
    {
        id: 'reflektointi',
        blocks: [
            {
                step: 0,
                text: 'Lopuksi reflektointi. Tein työn yksin. Opin, että markkinointimix on kokonaisuus: yksi heikko kilpailukeino voi mitätöidä vahvan tuotteen. Opin myös lähdekritiikkiä, sillä yrityksen oma viestintä ja riippumattomat lähteet kertoivat eri tarinan. Seuraavalla kerralla haastattelisin tilaajaa tai jälleenmyyjää.',
            },
            {
                step: 1,
                text: 'Käytin työssä tekoälyä tiedonhakuun, kuvakaappauksiin, esityksen ohjelmointiin ja käsikirjoituksen luonnosteluun. Valinnat ja tarkistukset tein itse, eikä tekoälyä ole käytetty lähteenä.',
            },
        ],
    },
    {
        id: 'lahteet-1',
        blocks: [
            {
                step: 0,
                text: 'Lähteet ovat näillä dioilla Haaga-Helian ohjeen mukaisesti. Teoria nojaa kurssimateriaaliin ja kahteen oppikirjaan. Selaan diat nopeasti läpi.',
            },
        ],
    },
    {
        id: 'kiitos',
        blocks: [
            {
                step: 0,
                text: 'Kiitos! Tuote saa asiakkaan aloittamaan tilauksen, mutta hinta ja palvelu ratkaisevat, jatkuuko se. Vastaan mielelläni kysymyksiin.',
            },
        ],
    },
];

export const scriptsBySlide: Record<string, SlideScript> = Object.fromEntries(
    slideScripts.map((script) => [script.id, script]),
);
