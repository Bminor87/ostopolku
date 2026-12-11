/**
 * The seven competitive tools of the services marketing mix, in the order
 * they are drawn on the 7P ring.
 */
export type PKey =
    | 'tuote'
    | 'hinta'
    | 'saatavuus'
    | 'viestinta'
    | 'ymparisto'
    | 'ihmiset'
    | 'prosessit';

export const sevenP: { key: PKey; label: string; english: string }[] = [
    { key: 'tuote', label: 'Tuote', english: 'Product' },
    { key: 'hinta', label: 'Hinta', english: 'Price' },
    { key: 'saatavuus', label: 'Saatavuus', english: 'Place' },
    { key: 'viestinta', label: 'Viestintä', english: 'Promotion' },
    { key: 'ymparisto', label: 'Ympäristö', english: 'Physical evidence' },
    { key: 'ihmiset', label: 'Ihmiset', english: 'People' },
    { key: 'prosessit', label: 'Prosessit', english: 'Processes' },
];

export type DeckSectionKey =
    | 'alku'
    | 'yritys'
    | 'brandi'
    | 'hinta'
    | 'saatavuus'
    | 'viestinta'
    | 'ymparisto'
    | 'henkilosto'
    | 'prosessit'
    | 'vastuullisuus'
    | 'analyysi'
    | 'reflektointi'
    | 'lahteet'
    | 'liitteet';

export type DeckSection = {
    key: DeckSectionKey;
    /** Number of the section in the assignment, shown as a kicker. */
    number: string | null;
    title: string;
    short: string;
    /** The competitive tools that light up on the 7P ring. */
    highlights: PKey[];
    /** CSS colour used for the section accent. */
    color: string;
};

const allP = sevenP.map((item) => item.key);

export const deckSections: DeckSection[] = [
    {
        key: 'alku',
        number: null,
        title: 'Markkinointimix',
        short: 'Alku',
        highlights: [],
        color: 'var(--brand)',
    },
    {
        key: 'yritys',
        number: '1',
        title: 'Kohdeyritys ja sen tuotteet',
        short: 'Tuote',
        highlights: ['tuote'],
        color: 'var(--brand)',
    },
    {
        key: 'brandi',
        number: '2',
        title: 'Brändi',
        short: 'Brändi',
        highlights: ['tuote'],
        color: 'var(--segment-b)',
    },
    {
        key: 'hinta',
        number: '3',
        title: 'Hinnoittelu',
        short: 'Hinta',
        highlights: ['hinta'],
        color: 'var(--segment-c)',
    },
    {
        key: 'saatavuus',
        number: '4',
        title: 'Saatavuus',
        short: 'Saatavuus',
        highlights: ['saatavuus'],
        color: 'var(--segment-d)',
    },
    {
        key: 'viestinta',
        number: '5',
        title: 'Markkinointiviestintä',
        short: 'Viestintä',
        highlights: ['viestinta'],
        color: 'var(--segment-a)',
    },
    {
        key: 'ymparisto',
        number: '6',
        title: 'Palveluympäristö',
        short: 'Ympäristö',
        highlights: ['ymparisto'],
        color: 'var(--segment-b)',
    },
    {
        key: 'henkilosto',
        number: '7',
        title: 'Henkilöstö',
        short: 'Henkilöstö',
        highlights: ['ihmiset'],
        color: 'var(--brand)',
    },
    {
        key: 'prosessit',
        number: '8',
        title: 'Prosessit',
        short: 'Prosessit',
        highlights: ['prosessit'],
        color: 'var(--segment-c)',
    },
    {
        key: 'vastuullisuus',
        number: '9',
        title: 'Vastuullisuus',
        short: 'Vastuullisuus',
        highlights: allP,
        color: 'var(--segment-c)',
    },
    {
        key: 'analyysi',
        number: '10',
        title: 'Kilpailukeinojen analyysi',
        short: 'Analyysi',
        highlights: allP,
        color: 'var(--segment-a)',
    },
    {
        key: 'reflektointi',
        number: '12',
        title: 'Reflektointi',
        short: 'Reflektointi',
        highlights: [],
        color: 'var(--segment-d)',
    },
    {
        key: 'lahteet',
        number: '11',
        title: 'Lähteet',
        short: 'Lähteet',
        highlights: [],
        color: 'var(--brand)',
    },
    {
        key: 'liitteet',
        number: null,
        title: 'Liitteet',
        short: 'Liitteet',
        highlights: [],
        color: 'var(--segment-b)',
    },
];

const byKey = new Map(deckSections.map((section) => [section.key, section]));

export function getDeckSection(key: DeckSectionKey): DeckSection {
    const section = byKey.get(key);

    if (!section) {
        throw new Error(`Unknown deck section "${key}"`);
    }

    return section;
}
