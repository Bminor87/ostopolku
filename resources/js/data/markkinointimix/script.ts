import type { SlideScript } from '@/components/deck/types';

/**
 * The spoken script of the presentation, slide by slide. Each block is
 * spoken during the reveal step it names, so the script page, the
 * downloadable document and the presenter view all stay in step with the
 * slides.
 */
export const slideScripts: SlideScript[] = [
    {
        id: 'kansi',
        blocks: [
            {
                step: 0,
                text: 'Hei kaikki! Olen Jesse Hellman. Jatkan samasta yrityksestä kuin ensimmäisessä oppimistehtävässä: Native Instrumentsista ja sen NI 360 -tilauksesta. Tänään käyn läpi, miten yritys käyttää markkinoinnin seitsemää kilpailukeinoa. Samalla kerron, missä se mielestäni onnistuu ja missä horjuu.',
            },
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
                text: 'Native Instruments on berliiniläinen yritys, joka tekee ohjelmistoja ja laitteita musiikin tekemiseen. Yhtiön mukaan se on toiminut Berliinissä kolmekymmentä vuotta. Rekisteröityneitä käyttäjiä on uuden omistajan mukaan yli 25 miljoonaa.',
            },
            {
                step: 1,
                text: 'Viime vuodet ovat olleet myrskyisiä. NI 360 -tilaus esiteltiin toukokuussa 2024. Tammikuussa 2026 yhtiö hakeutui maksukyvyttömyysmenettelyyn, ja toukokuussa sen ostamisesta sopi yhdysvaltalainen inMusic, joka omistaa muun muassa Akain ja Moogin.',
            },
            {
                step: 2,
                text: 'Kauppa astui voimaan heinäkuussa. Samalla konserni purettiin: iZotope myytiin Boris FX:lle, ja Plugin Alliance ja Brainworx palasivat perustajalleen. Elokuussa uutisoitiin Britannian toimiston sulkemisesta ja noin sadasta irtisanotusta. Tätä lukua inMusic ei ole vahvistanut.',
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
                text: 'Ensimmäinen tuoteryhmä on ohjelmistot. Laskin verkkokaupasta kuusi Komplete-pakettia, yli seitsemänsataa soitinta, 35 efektiä ja noin 350 äänipakettia.',
            },
            {
                step: 2,
                text: 'Toinen ryhmä on laitteet: koskettimistot, Maschine-rumpukoneet ja Traktor-DJ-ohjaimet. Niitä on yhteensä vain kolmetoista.',
            },
            {
                step: 3,
                text: 'Kolmas ryhmä on palvelut ja alusta. Siihen kuuluvat NI 360 -tilaus, latausohjelma Native Access, NKS-yhteensopivuusstandardi ja parikymmentä ilmaistuotetta.',
            },
            {
                step: 4,
                text: 'Lajitelma on siis kapea, mutta valikoima poikkeuksellisen syvä. Huomatkaa, että soittimista suurin osa on kumppanien tekemiä. NI myy ennen kaikkea alustaa, jolle muut rakentavat.',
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
                text: 'Tarkennetaan itse tuotteeseen. Tuotetta voi tarkastella kolmena kerroksena, ja rakentaminen aloitetaan aina ytimestä.',
            },
            {
                step: 1,
                text: 'Ydinhyöty ei ole ohjelmisto vaan lopputulos: ammattitason soundi ideasta valmiiksi kappaleeksi ilman suurta kertainvestointia.',
            },
            {
                step: 2,
                text: 'Perustuote on se, mitä tilaaja konkreettisesti saa. Pro-tasolla se on yli 150 pluginia, 24 000 loopia ja ääntä sekä täysi Kontakt 8.',
            },
            {
                step: 3,
                text: 'Laajennettu tuote tuo lisäarvon: kahden viikon ilmainen kokeilu, asennus kolmelle koneelle, uudet tuotteet mukaan puolen vuoden viiveellä sekä tuki ja yhteisö.',
            },
            {
                step: 4,
                text: 'Sitten palvelutuotteen tärkein piirre: omistusoikeus ei siirry. Kun tilaus päättyy, soittimet lakkaavat toimimasta. Sisältökin voi muuttua. iZotopen tuotteet poistuivat uusilta tilaajilta elokuussa, kun brändi myytiin.',
            },
        ],
    },
    {
        id: 'erottautuminen',
        blocks: [
            {
                step: 0,
                text: 'Mitä tarvetta tilaus tyydyttää? Persoonani Aleksi on elokuvasäveltäjä. Hän tarvitsee laajan ja ajan tasalla olevan soundivalikoiman heti, ilman tuhansien eurojen kertaostoa.',
            },
            {
                step: 1,
                text: 'Kilpailijoita riittää. Vertailussa näkyy kaksi asiaa. NI 360 Pro on selvästi kallein, ja sisältöä mitataan muuallakin sadoissa tai tuhansissa tuotteissa.',
            },
            {
                step: 2,
                text: 'NI erottuu alustalla. Kontaktia pidetään alansa standardina, ja NKS liittää yli kaksituhatta soitinta ja efektiä NI:n laitteisiin. Heikkous on omistus: Slate Digitalin ja Plugin Alliancen tilaaja saa joka vuosi tuotteita pysyvästi omakseen, NI:n tilaaja ei mitään.',
            },
            {
                step: 3,
                text: 'Elinkaarella tulkitsen tilanteen näin: Kontakt ja Komplete ovat kypsiä tuotteita, mutta NI 360 on vasta kasvuvaiheessa. Sen pitää vielä todistaa arvonsa.',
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
                text: 'Logo uudistettiin vuonna 2023. Se on NI-monogrammi, jossa N on yksi jatkuva viiva ja I pystypalkki. Vieressä on yrityksen nimi suuraakkosin.',
            },
            {
                step: 2,
                text: 'Brändivärit ovat käytännössä musta, valkoinen ja harmaa. Omaa korostusväriä ei ole, vaan väri tulee tuotekuvista. Tämä on oma havaintoni sivuston tyyleistä, sillä brändiohjeistoa NI ei ole julkaissut.',
            },
            {
                step: 3,
                text: 'Virallista slogania en löytänyt. Pääotsikoissa toistuu kaksi lausetta: yritysesittelyssä puhutaan äänen tulevaisuuden tutkimisesta ja tilaussivulla polusta ensimmäisestä kipinästä viimeiseen silaukseen.',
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
                text: 'Brändiarkkitehtuuri on selkeä: yksi yritysbrändi ja sen alla vahvat tuotebrändit, kuten Komplete, Kontakt, Maschine ja Traktor.',
            },
            {
                step: 2,
                text: 'Tuotebrändien maine on erinomainen. Sound On Sound -lehti pitää Kontaktia alansa standardina, ja Kontakt 8 palkittiin tänä vuonna lehden vuoden ohjelmistosoittimena. Yritysbrändiä taas ovat murentaneet logouudistus, jota käyttäjät pitivät vaikealukuisena, maksukyvyttömyys, irtisanomiset ja Trustpilotin arvosana 1,9.',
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
                text: 'Ensimmäinen on tilaajamalli eli NI 360. Se maksaa 15, 25 tai 55 euroa kuukaudessa ja tuo toistuvaa, ennustettavaa tuloa.',
            },
            {
                step: 2,
                text: 'Toinen on lisensointi eli perinteinen kertaosto. Komplete 26 maksaa versiosta riippuen 99 eurosta lähes kahteentuhanteen euroon, ja päivityksistä maksetaan erikseen.',
            },
            {
                step: 3,
                text: 'Kolmas on tavaran myynti eli laitteet: koskettimistot, rumpukoneet ja DJ-ohjaimet.',
            },
            {
                step: 4,
                text: 'Neljäs on freemium ja alusta. Ilmaistuotteet houkuttelevat käyttäjän sisään, ja kumppanien kirjastot myydään NI:n kaupassa. Oma huomioni: tilaus tasaa kassavirtaa, mutta se kilpailee yhtiön omien kertaostojen kanssa.',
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
                text: 'Hintaporrastusta on monenlaista. Opiskelija saa puolet pois, vuositilauksen saa kymmenen kuukauden hinnalla ja päivittäjän hinta riippuu siitä, minkä version hän omistaa. Kertaostoissa käytetään psykologisia ysihintoja.',
            },
            {
                step: 3,
                text: 'Kokonaisuutena hinnoittelu on arvo- ja imagoperusteista. Pro maksaa 55 euroa, kun kilpailevat tilaukset maksavat 15–30 dollaria. Hinta ei perustu kustannuksiin vaan Kontaktin asemaan.',
            },
        ],
    },
    {
        id: 'operointi',
        blocks: [
            {
                step: 0,
                text: 'Strategia on yksi asia, arki toinen. Hinnalla operointi tarkoittaa hinnan tilapäistä muuttamista myynnin vauhdittamiseksi, ja sitä NI tekee paljon.',
            },
            {
                step: 1,
                text: 'Vuonna 2025 kampanjat seurasivat toisiaan: kesällä alennusmyynti, jossa orkesterisarja lähti 90 prosentin alennuksella, Black Fridayna tilaus vuodeksi yhdeksän kuukauden hinnalla ja joulukuussa ilmaislahjoja sekä ostoskorin mukaan kasvava alennus.',
            },
            {
                step: 2,
                text: 'Kesällä 2026, kesken maksukyvyttömyyden, alennus oli enää 30 prosenttia. Nyt joulukuussa uusi omistaja myy Komplete 26:ta ensimmäistä kertaa puoleen hintaan.',
            },
            {
                step: 3,
                text: 'Arjessa käytetään muitakin keinoja: e-kuponki rekisteröinnistä, hintasuoja sekä laitteen ja ohjelmiston paketit. Pron hintaa on myös nostettu viidestäkymmenestä 55 euroon.',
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
                text: 'Suora kanava on NI:n oma verkkokauppa. NI 360:tä myydään vain sitä kautta, ilman välikäsiä.',
            },
            {
                step: 2,
                text: 'Kertalisenssejä ja laitteita myyvät myös jälleenmyyjät, kuten Thomann ja helsinkiläinen DLX Music. Tämä on yksiportainen kanava.',
            },
            {
                step: 3,
                text: 'Laitteissa väliin tulee osassa maista vielä maan jakelija. Huomatkaa kuitenkin oikea reuna: reitistä riippumatta ohjelmistot ladataan Native Access -sovelluksella. Se on yhteinen portti.',
            },
            {
                step: 4,
                text: 'Jakelu on tulkintani mukaan selektiivistä, eli mukana on vain alan erikoisliikkeitä. Ohjelmisto on käytössä minuuteissa, ja laitteet lähtevät kolmesta varastosta. Kivijalkaverkosto on ohut: NI:n jälleenmyyjähaku löytää Suomesta kaksi liikettä.',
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
                text: 'Sisäinen saatavuus kertoo, onko asiointi perillä vaivatonta. Valikko ja tasokortit ovat selkeät. Hinnat sen sijaan eivät näy tilaussivulla ennen kokeilun aloittamista, ja Pro-taso vaatii jopa teratavun levytilaa.',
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
                text: 'Mainontaa on paljon: Metan mainoskirjastossa oli joulukuun alussa noin 140 aktiivista mainosta Suomeen. Myynninedistämistä ovat kampanjat, ilmainen kokeilu ja arvonnat. Henkilökohtaista myyntityötä kuluttajille ei juuri ole.',
            },
            {
                step: 2,
                text: 'Tiedotus on hiljentynyt, sillä uusin lehdistötiedote on heinäkuulta. Suoramarkkinointi toimii: uutiskirje, muistutusviesti ennen kokeilun loppua ja ilmoitukset Native Accessissa.',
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
                text: 'Tässä neljä esimerkkiä: tilaussivu, blogin säveltäjähaastattelu, YouTube-kanava ja oma yhteisöfoorumi. Blogijuttu on suunnattu juuri Aleksin kaltaiselle säveltäjälle, ja sen lopussa ohjataan kokeilemaan tilausta.',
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
                text: 'Ostetuissa medioissa näkyvyydestä maksetaan. Kuvassa on Metan mainoskirjasto, jossa NI:n mainokset koskevat lähes yksinomaan Cyber Sale -kampanjaa.',
            },
            {
                step: 1,
                text: 'Toinen ostettu kanava ovat sisällöntuottajat. Tubettajan videon kuvauksessa on kumppanuuslinkki, ja NI maksaa palkkion toteutuneesta myynnistä.',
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
                text: 'Ansaittu media on julkisuutta, jota ei voi ostaa. Asiantuntijalehden arvio Kontakt 8:sta on kiittävä.',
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
                text: 'Omia medioita ovat verkkosivu, blogi, somekanavat, uutiskirje ja Native Access.',
            },
            {
                step: 2,
                text: 'Ostettuja ovat Meta-mainonta, kumppanuuslinkit ja maksettu videolevitys.',
            },
            {
                step: 3,
                text: 'Ansaittuja ovat lehtiarviot, palkinnot, asiakasarviot ja uutiset. Neljäs ryhmä on kumppanimediat, esimerkiksi jälleenmyyjien brändisivut. Niistä löysin ainoan suomenkielisen NI-sisällön.',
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
                text: 'Native Access taas on varasto ja tiski: sieltä tilaaja lataa ja päivittää kaiken.',
            },
            {
                step: 2,
                text: 'Asiakas on huomioitu ilmeessä ja saavutettavuudessa. Apuohjelma lukee ohjaimen toiminnot ääneen näkövammaiselle muusikolle. Heikkous on, että kivijalkaa ei ole: jos sovellus ei toimi, koko palveluympäristö on kiinni.',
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
                text: 'NI:n kilpailuetu on ollut osaamisessa. Äänisuunnittelijat ja kehittäjät tekevät soittimista vaikeasti kopioitavia.',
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
                text: 'Tiedotus: toimitusjohtaja kiitti henkilöstöä julkisessa kirjeessä kesken kriisin. Arvioin, että arjessa tieto kulkee intranetissä ja kokouksissa, mutta kriisissä osa kuultiin ensin mediasta.',
            },
            {
                step: 2,
                text: 'Koulutus: vuonna 2020 kaikille tuli pakollinen koulutus tiedostamattomista ennakkoluuloista. Arvioin, että uuden omistajan keskitetyssä tuessa NI-osaaminen pitää rakentaa uudelleen.',
            },
            {
                step: 3,
                text: 'Kannustus: etuina ovat ilmaiset ohjelmistot ja alennetut laitteet. Arvioni on, että motivaatio syntyy enemmän musiikista kuin palkasta.',
            },
            {
                step: 4,
                text: 'Yhteishenki ja hyvinvointi: arvoissa puhutaan yhtenäisyydestä ja monimuotoisuudesta. Arvioin, että toistuva epävarmuus heikentää työhyvinvointia, ja se näkyy asiakkaalle hitaampana palveluna.',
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
                text: 'Kirjattua palvelulupausta NI:llä ei ole, mutta markkinoinnissa luvataan kolme asiaa. Tilauksen voi perua tai vaihtaa milloin vain, ja se pitää. Projektien luvataan pysyvän tallessa, mutta usein kysytyissä kerrotaan, että ratkaisua vasta kehitetään. Tuen vasteaikaa ei luvata lainkaan.',
            },
            {
                step: 2,
                text: 'Asiakaspalvelu alkaa tekoälychatista, joka tekee tarvittaessa tukipyynnön asiantuntijalle. Rinnalla ovat tietopankki ja yhteisöfoorumi. Puhelinpalvelua ei ole.',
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
                text: 'Ylimmällä rivillä on asiakkaan toiminta: hän vertaa tasoja, luo tilin, asentaa, tekee musiikkia, maksaa ja lopulta peruu tai jatkaa.',
            },
            {
                step: 2,
                text: 'Toisella rivillä on palvelu, jonka asiakas näkee: tilaussivu, ilmainen kokeilu muistutuksineen, Native Access ja itse soittimet.',
            },
            {
                step: 3,
                text: 'Katkoviivan alla on näkymätön toiminta, kuten lisenssipalvelimet ja automaattinen laskutus. Alin rivi näyttää, missä asiakas voi olla vuorovaikutuksessa yrityksen kanssa.',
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
                text: 'Yhteisö paikkaa tukea: foorumilla on yli 20 000 vastattua kysymystä.',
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
                text: 'Ekologinen vastuu: ohjelmistot toimitetaan latauksina, mikä säästää pakkauksia ja kuljetuksia. Vanhojen laitteiden, esimerkiksi ensimmäisen Maschine-rumpukoneen, tuki ja korjaus on kuitenkin lopetettu. Silloin toimivasta laitteesta tulee sähköromua.',
            },
            {
                step: 2,
                text: 'Sosiaalinen vastuu on vahvin alue: saavutettavuustyökalut näkövammaisille, koulutusalennukset ja lahjoitukset kansalaisoikeusjärjestölle ja tyttöjen musiikkikoulutukseen.',
            },
            {
                step: 2,
                text: 'Varjopuoliakin on. Kesällä 2020 entiset työntekijät kertoivat LinkedInissä, että johto oli sivuuttanut mustien työntekijöiden varoitukset eräästä Maschine-mainoskampanjasta eikä puuttunut rasistisiin kommentteihin sisäisissä keskusteluissa. Toimitusjohtaja pyysi anteeksi, ja yhtiö käynnisti monimuotoisuusohjelman sadantuhannen euron budjetilla. Toinen varjopuoli ovat toistuvat irtisanomiset.',
            },
            {
                step: 3,
                text: 'Taloudellinen vastuu: toiminta ja asiakkaiden lisenssit turvattiin maksukyvyttömyyden läpi. Kriisin taustalla olivat kuitenkin velalla rahoitetut yritysostot: velkaa oli vuoden 2023 lopussa noin 250 miljoonaa puntaa.',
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
                text: 'Kiertotaloudessa kulutus perustuu omistamisen sijasta palvelujen käyttämiseen. Sitran viidestä liiketoimintamallista NI:llä toteutuu selvimmin tuote palveluna. Lisäksi kertalisenssin saa myydä eteenpäin.',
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
                text: 'Alun väitteeni siis pitää. Tuote saa asiakkaan aloittamaan tilauksen, mutta hinta, ihmiset ja prosessit ratkaisevat, jatkaako hän sitä, ja juuri ne saivat heikoimmat pisteet. Tilausmallissa tämä on ratkaisevaa, koska tulot syntyvät vasta, kun asiakas maksaa kuukaudesta toiseen.',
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
                text: 'Saatavuudessa, viestinnässä ja palveluympäristössä perusta on kunnossa. Puutteita ovat suomen kieli, uutisten kanssa ristiriitainen tarina ja hauras Native Access.',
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
                text: 'Yksi: palauta ihminen tukeen ja lupaa julkinen vasteaika. Kaksi: tee tilauksesta vuokrasta omaksi -malli, jossa tilaaja saa vuosittain jotain pysyvää, kuten Slate Digitalilla.',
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
                text: 'Lähteet ovat näillä dioilla Haaga-Helian ohjeen mukaisesti. Teoria nojaa kurssimateriaaliin, Bergströmin ja Leppäsen kirjaan sekä avoimeen Principles of Marketing -oppikirjaan. Selaan lähdediat nopeasti läpi.',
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
