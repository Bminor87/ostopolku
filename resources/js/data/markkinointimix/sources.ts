import { slideSources } from '@/data/markkinointimix/slide-sources';

/**
 * Every source used in the marketing mix presentation (Oppimistehtävä 2),
 * formatted according to the Haaga-Helia citation guide. The list is separate
 * from the sources of Oppimistehtävä 1 so that the "s.a. a, s.a. b" letters
 * run without gaps inside this reference list.
 */
export type DeckSource = {
    id: string;
    /** In-text citation without brackets, e.g. "Kirn 17.7.2026". */
    cite: string;
    /** In-text citation naming every author, used on first mention. */
    citeFull: string;
    /** Reference-list entry up to (but not including) the link. */
    entry: string;
    url?: string;
    /** Date the source was read; books and DOI links have none. */
    accessed?: string;
};

type RawSource = {
    id: string;
    /** Author as written in the reference list, e.g. "Kirn, P." */
    author: string;
    /** Author as written in the text, when it differs from `author`. */
    name?: string;
    /** In-text author form with every author named, for the first mention. */
    fullName?: string;
    /** Year, exact date or "s.a." when the source is undated. */
    date: string;
    title: string;
    /** Publisher, publication or medium that follows the title. */
    rest?: string;
    url?: string;
    /** Set to false for sources that take no "Luettu" date. */
    read?: boolean;
};

const READ = '6.12.2026';
const COURSE =
    'MAR001HH1A Asiakasymmärrys ja markkinointi -opintojakson esitysmateriaali Moodlessa. Haaga-Helia ammattikorkeakoulu.';
const HH = 'Haaga-Helia ammattikorkeakoulu';
const NI = 'Native Instruments';
const SUPPORT =
    'https://support.native-instruments.com/support/solutions/articles';

const raw: RawSource[] = [
    // Kurssimateriaalit (Moodle)
    {
        id: 'hh-tuote',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Tuote',
        rest: COURSE,
    },
    {
        id: 'hh-brandi',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Tuote & brändi',
        rest: COURSE,
    },
    {
        id: 'hh-hinta',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Hinta',
        rest: COURSE,
    },
    {
        id: 'hh-saatavuus',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Saatavuus',
        rest: COURSE,
    },
    {
        id: 'hh-viestinta',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Markkinointiviestintä',
        rest: COURSE,
    },
    {
        id: 'hh-ihmiset',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Ihmiset',
        rest: COURSE,
    },
    {
        id: 'hh-ymparisto',
        author: HH,
        date: 's.a.',
        title: 'Markkinointimix: Palveluympäristö ja prosessit',
        rest: COURSE,
    },
    {
        id: 'hh-vastuullisuus',
        author: HH,
        date: 's.a.',
        title: 'Markkinointi ja vastuullisuus',
        rest: COURSE,
    },

    // Teoria ja ohjeet
    {
        id: 'bergstrom',
        author: 'Bergström, S. & Leppänen, A.',
        name: 'Bergström & Leppänen',
        date: '2021',
        title: 'Yrityksen asiakasmarkkinointi',
        rest: '19., uudistettu painos. Edita. Helsinki.',
        read: false,
    },
    {
        id: 'openstax',
        author: 'Albrecht, M. G., Green, M. & Hoffman, L.',
        name: 'Albrecht ym.',
        fullName: 'Albrecht, Green & Hoffman',
        date: '2023',
        title: 'Principles of Marketing',
        rest: 'OpenStax. Houston.',
        url: 'https://openstax.org/books/principles-marketing/pages/1-unit-introduction',
    },
    {
        id: 'goi',
        author: 'Goi, C. L.',
        name: 'Goi',
        date: '2009',
        title: 'A Review of Marketing Mix: 4Ps or More?',
        rest: 'International Journal of Marketing Studies, 1, 1, s. 2–15. https://doi.org/10.5539/ijms.v1n1p2',
        read: false,
    },
    {
        id: 'yrittajat',
        author: 'Suomen Yrittäjät',
        date: 's.a.',
        title: 'Yritysvastuu',
        url: 'https://www.yrittajat.fi/tietopankki/liiketoiminta/yritysvastuu/',
    },
    {
        id: 'un-sdg',
        author: 'United Nations',
        date: 's.a.',
        title: 'The 17 Goals',
        rest: 'Department of Economic and Social Affairs.',
        url: 'https://sdgs.un.org/goals',
    },
    {
        id: 'yk-liitto',
        author: 'Suomen YK-liitto',
        date: 's.a.',
        title: 'Kestävä kehitys',
        url: 'https://www.ykliitto.fi/kestava-kehitys',
    },
    {
        id: 'sitra-kiertotalous',
        author: 'Sitra',
        date: 's.a.',
        title: 'Kiertotalous',
        rest: 'Tulevaisuussanasto.',
        url: 'https://www.sitra.fi/tulevaisuussanasto/kiertotalous/',
    },
    {
        id: 'sitra-mallit',
        author: 'Sitra',
        date: 's.a.',
        title: 'Kiertotalouden kiinnostavimmat 2.1',
        url: 'https://arkisto.sitra.fi/hankkeet/kiertotalouden-kiinnostavimmat/',
    },
    {
        id: 'hh-libguide',
        author: HH,
        date: '2026',
        title: 'Lähdeviittaamisen tueksi: Tekstiviitteet ja lähdeluettelo',
        url: 'https://libguides.haaga-helia.fi/lahdeviittaamisen-tueksi/tekstiviitteet-ja-lahdeluettelo',
    },
    {
        id: 'hh-tekoaly',
        author: HH,
        date: '2024',
        title: 'Tekoälyn käyttöohjeistus Haaga-Helia ammattikorkeakoulussa',
        url: 'https://www.haaga-helia.fi/fi/opiskelu/tekoalyn-kayttoohjeistus-haaga-helia-ammattikorkeakoulussa',
    },

    // Native Instruments: verkkosivut ja ehdot
    {
        id: 'ni-home',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments – Software and hardware for music production and DJ',
        url: 'https://www.native-instruments.com/en/',
    },
    {
        id: 'ni-about',
        author: NI,
        date: 's.a.',
        title: 'About us',
        url: 'https://www.native-instruments.com/pages/about-us',
    },
    {
        id: 'ni-360',
        author: NI,
        date: 's.a.',
        title: '360 subscription',
        url: 'https://www.native-instruments.com/pages/360-subscription',
    },
    {
        id: 'ni-included',
        author: NI,
        date: 's.a.',
        title: 'NI 360 Bundle | What’s Included?',
        url: `${SUPPORT}/69000879201-ni-360-bundle-what-s-included-`,
    },
    {
        id: 'ni-faq',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments | 360 FAQ',
        url: `${SUPPORT}/69000879178-native-instruments-360-faq`,
    },
    {
        id: 'ni-help-360',
        author: NI,
        date: 's.a.',
        title: 'Need help with your 360 subscription?',
        url: `${SUPPORT}/69000879167-need-help-with-your-360-subscription-`,
    },
    {
        id: 'ni-nks',
        author: NI,
        date: 's.a.',
        title: 'This is NKS',
        url: 'https://www.native-instruments.com/pages/this-is-nks',
    },
    {
        id: 'ni-komplete',
        author: NI,
        date: 's.a.',
        title: 'Komplete bundles',
        url: 'https://www.native-instruments.com/collections/komplete-bundles?country=FI',
    },
    {
        id: 'ni-update-prices',
        author: NI,
        date: 's.a.',
        title: 'Why are there different update prices for Komplete 26?',
        url: `${SUPPORT}/69000879168-why-are-there-different-update-prices-for-komplete-26-`,
    },
    {
        id: 'ni-edu',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments for students and teachers',
        url: 'https://www.native-instruments.com/pages/native-instruments-for-students-and-teachers',
    },
    {
        id: 'ni-cyber-sale',
        author: NI,
        date: 's.a.',
        title: 'Cyber Sale 2026',
        url: 'https://www.native-instruments.com/specials/cyber-sale',
    },
    {
        id: 'ni-evoucher',
        author: NI,
        date: 's.a.',
        title: 'E-Voucher Terms and Conditions',
        url: 'https://www.native-instruments.com/pages/e-voucher-terms-and-conditions',
    },
    {
        id: 'ni-refund',
        author: NI,
        date: 's.a.',
        title: 'Refund policy',
        url: 'https://www.native-instruments.com/policies/refund-policy',
    },
    {
        id: 'ni-terms',
        author: NI,
        date: '1.7.2026',
        title: 'Subscription terms and conditions',
        url: 'https://www.native-instruments.com/pages/subscription-terms-and-conditions',
    },
    {
        id: 'ni-shop-faq',
        author: NI,
        date: 's.a.',
        title: 'Online shop FAQ',
        url: 'https://www.native-instruments.com/en/shop-information/online-shop-faq/',
    },
    {
        id: 'ni-shipping',
        author: NI,
        date: 's.a.',
        title: 'Do I Have to Pay Shipping Fees and Will the Shipment be Subject to Import Taxes or Customs Duties?',
        url: `${SUPPORT}/69000879221-do-i-have-to-pay-shipping-fees-and-will-the-shipment-be-subject-to-import-taxes-or-customs-duties-`,
    },
    {
        id: 'ni-reseller-support',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments | Is there a Native Instruments reseller in my area?',
        url: `${SUPPORT}/69000879229-native-instruments-is-there-a-native-instruments-reseller-in-my-area-`,
    },
    {
        id: 'ni-resellers',
        author: NI,
        date: 's.a.',
        title: 'Resellers',
        url: 'https://www.native-instruments.com/pages/resellers',
    },
    {
        id: 'ni-native-access',
        author: NI,
        date: 's.a.',
        title: 'Native Access',
        url: 'https://www.native-instruments.com/pages/native-access',
    },
    {
        id: 'ni-support-home',
        author: NI,
        date: 's.a.',
        title: 'Support',
        url: 'https://support.native-instruments.com/support/home',
    },
    {
        id: 'ni-contact-support',
        author: NI,
        date: 's.a.',
        title: 'How to contact NI Support',
        url: `${SUPPORT}/69000880006-how-to-contact-ni-support`,
    },
    {
        id: 'ni-affiliate',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments | How to become a Native Instruments affiliate',
        url: `${SUPPORT}/69000879991-native-instruments-how-to-become-a-native-instruments-affiliate`,
    },
    {
        id: 'ni-accessibility',
        author: NI,
        date: 's.a.',
        title: 'NI Accessibility Helper',
        url: 'https://www.native-instruments.com/pages/ni-accessibility-helper',
    },
    {
        id: 'ni-end-of-service',
        author: NI,
        date: 's.a.',
        title: 'End of Service for Discontinued NI Hardware',
        url: `${SUPPORT}/69000879896-end-of-service-for-discontinued-ni-hardware`,
    },
    {
        id: 'ni-weee',
        author: NI,
        date: 's.a.',
        title: 'Electrical and Electronic Equipment Information for Private Households',
        url: 'https://www.native-instruments.com/pages/electrical-and-electronic-equipment-information-for-private-households',
    },
    {
        id: 'ni-eula',
        author: NI,
        date: 's.a.',
        title: 'End user license agreements',
        url: 'https://www.native-instruments.com/pages/end-user-license-agreements',
    },
    {
        id: 'ni-secondhand',
        author: NI,
        date: 's.a.',
        title: 'Buying or Selling a Native Instruments Product Second-Hand',
        url: `${SUPPORT}/69000879164-buying-or-selling-a-native-instruments-product-second-hand`,
    },
    {
        id: 'ni-careers',
        author: NI,
        date: 's.a.',
        title: 'Careers',
        url: 'https://www.native-instruments.com/pages/careers',
    },
    {
        id: 'ni-benefits',
        author: NI,
        date: 's.a.',
        title: 'Benefits',
        url: 'https://www.native-instruments.com/es/careers/benefits/',
    },
    {
        id: 'ni-community-drive',
        author: NI,
        date: 's.a.',
        title: 'Community Drive 2021',
        url: 'https://www.native-instruments.com/en/press-area/music-production/community-drive-2021/',
    },
    {
        id: 'ni-press',
        author: NI,
        date: 's.a.',
        title: 'News',
        rest: 'Lehdistöhuone.',
        url: 'https://native-instruments.prowly.com/releases/news',
    },

    // Native Instruments: kanavat ja päivätyt julkaisut
    {
        id: 'ni-youtube',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments',
        rest: 'YouTube-kanava.',
        url: 'https://www.youtube.com/@NativeInstruments',
    },
    {
        id: 'ni-forum',
        author: NI,
        date: 's.a.',
        title: 'Community',
        rest: 'Keskustelufoorumi.',
        url: 'https://community.native-instruments.com/',
    },
    {
        id: 'ni-linkedin',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments',
        rest: 'LinkedIn-yrityssivu.',
        url: 'https://www.linkedin.com/company/native-instruments',
    },
    {
        id: 'ni-discord',
        author: NI,
        date: 's.a.',
        title: 'Native Instruments',
        rest: 'Discord-palvelin.',
        url: 'https://discord.com/servers/native-instruments-1373656442346799226',
    },
    {
        id: 'ni-forum-brand',
        author: NI,
        date: '23.5.2023',
        title: 'Native Instruments new brand identity',
        rest: 'NI Community.',
        url: 'https://community.native-instruments.com/discussion/13386/native-instruments-new-brand-identity',
    },
    {
        id: 'ni-press-summer',
        author: NI,
        date: '25.6.2025',
        title: 'Summer sales expire this weekend from Native Instruments and iZotope',
        rest: 'Lehdistötiedote.',
        url: 'https://native-instruments.prowly.com/410469-summer-sales-expire-this-weekend-from-native-instruments-and-izotope',
    },
    {
        id: 'ni-blog-cyber',
        author: NI,
        date: '27.11.2025',
        title: 'The best Cyber Season deals at Native Instruments',
        url: 'https://www.native-instruments.com/blogs/blog/cyber-season',
    },
    {
        id: 'ni-blog-bates',
        author: NI,
        date: '5.3.2026',
        title: 'Speed, melody, and instinct: Will Bates on composing for streaming with Kontakt',
        url: 'https://www.native-instruments.com/blogs/blog/will-bates',
    },
    {
        id: 'ni-press-superbooth',
        author: NI,
        date: '6.5.2026',
        title: 'Native Instruments at Superbooth 2026: A full look at the interactive booth and schedule',
        rest: 'Lehdistötiedote.',
        url: 'https://native-instruments.prowly.com/456901-native-instruments-at-superbooth-2026-a-full-look-at-the-interactive-booth-and-schedule',
    },
    {
        id: 'ni-forum-inmusic-faq',
        author: NI,
        date: '8.5.2026',
        title: 'Native Instruments joins inMusic FAQs',
        rest: 'NI Community.',
        url: 'https://community.native-instruments.com/discussion/50747/native-instruments-joins-inmusic-faqs',
    },
    {
        id: 'ni-forum-care',
        author: NI,
        date: '3.7.2026',
        title: 'How to get in touch with our Customer Care',
        rest: 'NI Community.',
        url: 'https://community.native-instruments.com/discussion/51205/how-to-get-in-touch-with-our-customer-care',
    },
    {
        id: 'ni-forum-support',
        author: 'NI Community',
        date: '11.4.2025',
        title: 'Support',
        rest: 'Keskusteluketju.',
        url: 'https://community.native-instruments.com/discussion/44341/support',
    },

    // inMusic ja kaupan osapuolet
    {
        id: 'inmusic-pr',
        author: 'inMusic Brands',
        date: '8.5.2026',
        title: 'inMusic and Native Instruments Unite',
        rest: 'Lehdistötiedote.',
        url: 'https://inmusicbrands.com/press/inmusic-native/',
    },
    {
        id: 'inmusic-careers',
        author: 'inMusic Brands',
        date: 's.a.',
        title: 'Careers at inMusic',
        url: 'https://inmusicbrands.pinpointhq.com/',
    },
    {
        id: 'goerg',
        author: 'GÖRG',
        date: '3.7.2026',
        title: 'Sale of the Native Instruments Group to investors successfully completed',
        rest: 'Lehdistötiedote.',
        url: 'https://www.goerg.de/en/insights/publications/03-07-2026/sale-of-the-native-instruments-group-to-investors-successfully-completed',
    },

    // Uutiset, arviot ja yhteisöt
    {
        id: 'kirn-insolvency',
        author: 'Kirn, P.',
        name: 'Kirn',
        date: '27.1.2026',
        title: 'Native Instruments GmbH is in preliminary insolvency',
        rest: 'CDM.',
        url: 'https://cdm.link/ni-insolvency/',
    },
    {
        id: 'kirn-after',
        author: 'Kirn, P.',
        name: 'Kirn',
        date: '17.7.2026',
        title: 'NI after NI: which brand is where, and who owns whom',
        rest: 'CDM.',
        url: 'https://cdm.link/ni-after-ni-which-brand-is-where-and-who-owns-whom/',
    },
    {
        id: 'kirn-massive',
        author: 'Kirn, P.',
        name: 'Kirn',
        date: '27.10.2026',
        title: 'NI’s new Massive XL is nicely overstuffed but easier to morph, mutate, and play',
        rest: 'CDM.',
        url: 'https://cdm.link/massive-xl-first-impressions/',
    },
    {
        id: 'mullen-maschine',
        author: 'Mullen, M.',
        name: 'Mullen',
        date: '17.10.2024',
        title: 'Native Instruments discontinues Maschine MK1 and MK2, but new Maschine software is on the way – with stem separation and more',
        rest: 'MusicRadar.',
        url: 'https://www.musicradar.com/music-tech/native-instruments-discontinues-maschine-mk1-and-mk2-but-new-maschine-software-is-on-the-way-with-stem-separation-and-more',
    },
    {
        id: 'mullen-uk',
        author: 'Mullen, M.',
        name: 'Mullen',
        date: '12.8.2026',
        title: 'inMusic reportedly closes down Native Instruments’ UK office as senior leadership exits company',
        rest: 'MusicRadar.',
        url: 'https://www.musicradar.com/music-tech/inmusic-reportedly-closes-down-native-instruments-uk-office-as-senior-leadership-exits-company',
    },
    {
        id: 'hinton-2019',
        author: 'Hinton, P.',
        name: 'Hinton',
        date: '5.9.2019',
        title: 'Native Instruments lays off around 100 staff amid ‘global restructuring’',
        rest: 'Mixmag.',
        url: 'https://mixmag.net/read/native-instruments-lays-off-100-staff-global-restructuring-tech',
    },
    {
        id: 'hinton-racism',
        author: 'Hinton, P.',
        name: 'Hinton',
        date: '12.6.2020',
        title: 'Native Instruments is facing calls to address an inadequate response to alleged racism within the company',
        rest: 'Mixmag.',
        url: 'https://mixmag.net/read/native-instruments-alleged-racism-response-news',
    },
    {
        id: 'hinton-measures',
        author: 'Hinton, P.',
        name: 'Hinton',
        date: '1.7.2020',
        title: 'Native Instruments announces measures to improve workplace diversity and inclusion',
        rest: 'Mixmag.',
        url: 'https://mixmag.net/read/native-instruments-measures-improve-workplace-diversity-inclusion-news',
    },
    {
        id: 'lawson',
        author: 'Lawson, M.',
        name: 'Lawson',
        date: '28.1.2023',
        title: 'Soundwide, parent company of Native Instruments, lays off eight percent of global workforce',
        rest: 'Resident Advisor.',
        url: 'https://ra.co/news/78432',
    },
    {
        id: 'nugent',
        author: 'Nugent, J.',
        name: 'Nugent',
        date: '28.1.2026',
        title: 'Native Instruments GmbH enters preliminary insolvency',
        rest: 'Bedroom Producers Blog.',
        url: 'https://bedroomproducersblog.com/2026/01/28/native-instruments-insolvency/',
    },
    {
        id: 'williams',
        author: 'Williams, N.',
        name: 'Williams',
        date: '19.3.2026',
        title: 'Native Instruments CEO statement',
        rest: 'Sound On Sound.',
        url: 'https://www.soundonsound.com/news/native-instruments-ceo-statement',
    },
    {
        id: 'walden',
        author: 'Walden, J.',
        name: 'Walden',
        date: '2024',
        title: 'Native Instruments Kontakt 8',
        rest: 'Sound On Sound, joulukuu 2024.',
        url: 'https://www.soundonsound.com/reviews/native-instruments-kontakt-8',
    },
    {
        id: 'sos-360',
        author: 'Sound On Sound',
        date: '8.5.2024',
        title: 'Native Instruments preview NI 360',
        url: 'https://www.soundonsound.com/news/native-instruments-preview-ni-360',
    },
    {
        id: 'sos-nks',
        author: 'Sound On Sound',
        date: '18.2.2025',
        title: 'Native Instruments expand NKS partnerships',
        url: 'https://www.soundonsound.com/news/native-instruments-expand-nks-partnerships',
    },
    {
        id: 'sos-awards',
        author: 'Sound On Sound',
        date: '2026',
        title: '2026 SOS Awards: The Results',
        url: 'https://www.soundonsound.com/reviews/2026-sos-awards-results',
    },
    {
        id: 'kvr-awards',
        author: 'KVR Audio',
        date: '3.11.2025',
        title: 'Best Audio and MIDI Software – 2025 KVR Readers’ Choice Awards Winners',
        url: 'https://www.kvraudio.com/best-audio-and-midi-software---2025-kvr-readers-choice-awards-winners-announced',
    },
    {
        id: 'kvr-summer',
        author: 'KVR Audio',
        date: '1.6.2026',
        title: 'Native Instruments – Summer Of Sound now on',
        rest: 'Keskusteluketju.',
        url: 'https://www.kvraudio.com/forum/viewtopic.php?p=9250292',
    },
    {
        id: 'vance',
        author: 'Vance, W.',
        name: 'Vance',
        date: '15.12.2025',
        title: 'Native Instruments and iZotope Launch Holiday Sale With Free Plugins and Storewide Savings',
        rest: 'Magnetic Magazine.',
        url: 'https://magneticmag.com/2025/12/native-instruments-and-izotope-launch-holiday-sale-with-free-plugins-and-storewide-savings/',
    },
    {
        id: 'rekkerd',
        author: 'Rekkerd',
        date: '1.6.2026',
        title: 'Native Instruments Summer Sale: Save 30% on instruments, effects & sounds',
        url: 'https://rekkerd.org/native-instruments-summer-instruments-effects-sounds/',
    },
    {
        id: 'trustpilot',
        author: 'Trustpilot',
        date: 's.a.',
        title: 'Native Instruments',
        url: 'https://www.trustpilot.com/review/native-instruments.com',
    },
    {
        id: 'meta-ads',
        author: 'Meta',
        date: 's.a.',
        title: 'Ad Library: Native Instruments',
        url: 'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=FI&view_all_page_id=288365511299399',
    },
    {
        id: 'gibbons',
        author: 'Gibbons, J.',
        name: 'Gibbons',
        date: '5.5.2026',
        title: 'Komplete 26 is here, let’s check the new additions!',
        rest: 'YouTube-video.',
        url: 'https://www.youtube.com/watch?v=ihDzyCavPLE',
    },
    {
        id: 'weaver',
        author: 'Weaver Beats',
        date: '29.7.2026',
        title: 'The Native Instruments Situation is NUCLEAR...',
        rest: 'YouTube-video.',
        url: 'https://www.youtube.com/watch?v=vNBvN388l4s',
    },
    {
        id: 'sourceaudio',
        author: 'SourceAudio',
        date: '6.1.2026',
        title: 'SourceAudio Announces Long-Term AI Dataset Licensing Partnership with Native Instruments',
        rest: 'Lehdistötiedote.',
        url: 'https://jaybirdcom.com/sourceaudio-announces-long-term-ai-dataset-licensing-partnership-with-native-instruments/',
    },
    {
        id: 'roland-ai',
        author: 'Roland',
        date: '24.6.2024',
        title: 'Music Industry Unites to Protect the Rights of Musicians Amid the Growth of Generative AI Technology',
        rest: 'Lehdistötiedote.',
        url: 'https://www.roland.com/us/company/press_releases/2024/Music-Industry-Unites-to-Protect-the-Rights-of-Mus/',
    },

    // Jälleenmyyjät, kumppanit ja kilpailijat
    {
        id: 'dlx',
        author: 'Deluxe Music',
        date: 's.a.',
        title: 'Native Instruments',
        url: 'https://www.dlxmusic.fi/tuotemerkit/native-instruments',
    },
    {
        id: 'thomann',
        author: 'Thomann',
        date: 's.a.',
        title: 'Native Instruments Komplete 26 Standard',
        url: 'https://www.thomann.fi/native_instruments_komplete_26_standard.htm',
    },
    {
        id: 'arturia-keylab',
        author: 'Arturia',
        date: 's.a.',
        title: 'KeyLab 88 mk3',
        url: 'https://www.arturia.com/products/hybrid-synths/keylab-88-mk3/overview',
    },
    {
        id: 'eastwest',
        author: 'EastWest',
        date: 's.a.',
        title: 'ComposerCloud+',
        url: 'https://www.soundsonline.com/composercloud',
    },
    {
        id: 'slate',
        author: 'Slate Digital',
        date: 's.a.',
        title: 'Complete Access Bundle',
        url: 'https://slatedigital.com/complete-access-bundle/',
    },
    {
        id: 'plugin-alliance',
        author: 'Plugin Alliance',
        date: 's.a.',
        title: 'Subscriptions',
        url: 'https://www.plugin-alliance.com/pages/subscriptions',
    },
    {
        id: 'waves',
        author: 'Waves',
        date: 's.a.',
        title: 'Subscriptions',
        url: 'https://www.waves.com/subscriptions',
    },
    {
        id: 'musio',
        author: 'Musio',
        date: 's.a.',
        title: 'Musio',
        url: 'https://musio.com/',
    },
];

/** Ids of the cited sources, in the order of their first citation. */
const citationOrder = [
    ...new Set(
        slideSources.flatMap(([, items]) =>
            items.map((item) => (typeof item === 'string' ? item : item.id)),
        ),
    ),
];

const rawById = new Map(raw.map((source) => [source.id, source]));

for (const id of citationOrder) {
    if (!rawById.has(id)) {
        throw new Error(`Slide cites unknown deck source "${id}"`);
    }
}

/**
 * Sources that share an author and a year are told apart with a letter,
 * given in the order in which they are first cited.
 */
function letterFor(source: RawSource): string {
    const siblings = citationOrder
        .map((id) => rawById.get(id))
        .filter(
            (candidate): candidate is RawSource =>
                candidate !== undefined &&
                candidate.author === source.author &&
                candidate.date === source.date,
        );

    if (siblings.length < 2) {
        return '';
    }

    const letter = lettersFor(siblings.indexOf(source));

    return source.date === 's.a.' ? ` ${letter}` : letter;
}

/** Turns 0, 1 … 25, 26, 27 into a, b … z, aa, ab. */
function lettersFor(index: number): string {
    let letters = '';

    for (let rest = index; rest >= 0; rest = Math.floor(rest / 26) - 1) {
        letters = String.fromCharCode(97 + (rest % 26)) + letters;
    }

    return letters;
}

function build(source: RawSource): DeckSource {
    const dated = `${source.date}${letterFor(source)}`;
    const title = /[.?!]$/.test(source.title)
        ? source.title
        : `${source.title}.`;

    return {
        id: source.id,
        cite: `${source.name ?? source.author} ${dated}`,
        citeFull: `${source.fullName ?? source.name ?? source.author} ${dated}`,
        entry: [`${source.author} ${dated}.`, title, source.rest]
            .filter(Boolean)
            .join(' '),
        url: source.url,
        accessed: source.read === false ? undefined : READ,
    };
}

const cited = citationOrder
    .map((id) => rawById.get(id))
    .filter((source): source is RawSource => source !== undefined)
    .map(build);

/**
 * The reference list: every cited source, sorted alphabetically by the start
 * of the entry. Finnish collation keeps å, ä and ö at the end of the alphabet.
 * Sources told apart by a letter keep their letter order, so that "aa"
 * follows "z" instead of "a".
 */
export const deckSources: DeckSource[] = cited
    .map((source, order) => ({ source, order, raw: rawById.get(source.id) }))
    .sort((first, second) =>
        first.raw?.author === second.raw?.author &&
        first.raw?.date === second.raw?.date
            ? first.order - second.order
            : first.source.entry.localeCompare(second.source.entry, 'fi', {
                  sensitivity: 'base',
              }),
    )
    .map(({ source }) => source);

const byId = new Map(cited.map((source) => [source.id, source]));

export function getDeckSource(id: string): DeckSource {
    const source = byId.get(id);

    if (!source) {
        throw new Error(`Unknown or uncited deck source "${id}"`);
    }

    return source;
}

export function formatDeckSource(source: DeckSource): string {
    return [
        source.entry,
        source.url && `Luettavissa: ${source.url}.`,
        source.accessed && `Luettu: ${source.accessed}.`,
    ]
        .filter(Boolean)
        .join(' ');
}
