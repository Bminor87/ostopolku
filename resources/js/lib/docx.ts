/**
 * A minimal Word document writer. It produces a valid .docx file in the
 * browser without any dependencies: the document parts are plain XML and the
 * zip container stores them uncompressed.
 */

export type DocxRun = {
    text: string;
    bold?: boolean;
    italic?: boolean;
    /** Hex colour without the leading #, e.g. "C2410C". */
    color?: string;
};

export type DocxParagraph = {
    style?: 'Title' | 'Subtitle' | 'Heading1' | 'Heading2' | 'Note' | 'Source';
    runs: DocxRun[];
};

const encoder = new TextEncoder();

function escapeXml(text: string): string {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

function runXml(run: DocxRun): string {
    const properties = [
        run.bold ? '<w:b/>' : '',
        run.italic ? '<w:i/>' : '',
        run.color ? `<w:color w:val="${run.color}"/>` : '',
    ].join('');

    return `<w:r>${properties ? `<w:rPr>${properties}</w:rPr>` : ''}<w:t xml:space="preserve">${escapeXml(run.text)}</w:t></w:r>`;
}

function paragraphXml(paragraph: DocxParagraph): string {
    const style = paragraph.style
        ? `<w:pPr><w:pStyle w:val="${paragraph.style}"/></w:pPr>`
        : '';

    return `<w:p>${style}${paragraph.runs.map(runXml).join('')}</w:p>`;
}

const xmlHeader = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const wordNamespace =
    'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';

const contentTypes = `${xmlHeader}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`;

const rootRelationships = `${xmlHeader}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;

const documentRelationships = `${xmlHeader}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;

function styleXml(
    id: string,
    name: string,
    paragraphProperties: string,
    runProperties: string,
): string {
    return `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${paragraphProperties}</w:pPr><w:rPr>${runProperties}</w:rPr></w:style>`;
}

const styles = `${xmlHeader}<w:styles ${wordNamespace}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="26"/><w:lang w:val="fi-FI"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${styleXml('Title', 'Title', '<w:spacing w:after="80"/>', '<w:b/><w:sz w:val="48"/>')}${styleXml('Subtitle', 'Subtitle', '<w:spacing w:after="320"/>', '<w:color w:val="555555"/><w:sz w:val="24"/>')}${styleXml('Heading1', 'heading 1', '<w:keepNext/><w:spacing w:before="480" w:after="200"/><w:outlineLvl w:val="0"/>', '<w:b/><w:color w:val="C2410C"/><w:sz w:val="36"/>')}${styleXml('Heading2', 'heading 2', '<w:keepNext/><w:spacing w:before="320" w:after="120"/><w:outlineLvl w:val="1"/>', '<w:b/><w:sz w:val="28"/>')}${styleXml('Note', 'Note', '<w:ind w:left="360"/><w:spacing w:after="120"/>', '<w:i/><w:color w:val="555555"/><w:sz w:val="22"/>')}${styleXml('Source', 'Source', '<w:ind w:left="360" w:hanging="360"/><w:spacing w:after="100" w:line="260" w:lineRule="auto"/>', '<w:sz w:val="20"/>')}</w:styles>`;

function documentXml(paragraphs: DocxParagraph[]): string {
    return `${xmlHeader}<w:document ${wordNamespace}><w:body>${paragraphs.map(paragraphXml).join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1417" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}

const crcTable = Array.from({ length: 256 }, (_, index) => {
    let value = index;

    for (let bit = 0; bit < 8; bit++) {
        value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }

    return value >>> 0;
});

function crc32(bytes: Uint8Array): number {
    let crc = 0xffffffff;

    for (const byte of bytes) {
        crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    }

    return (crc ^ 0xffffffff) >>> 0;
}

function header(values: [size: 2 | 4, value: number][]): Uint8Array {
    const length = values.reduce((total, [size]) => total + size, 0);
    const view = new DataView(new ArrayBuffer(length));
    let offset = 0;

    for (const [size, value] of values) {
        if (size === 2) {
            view.setUint16(offset, value, true);
        } else {
            view.setUint32(offset, value, true);
        }

        offset += size;
    }

    return new Uint8Array(view.buffer);
}

/** Packs files into an uncompressed zip archive. */
function zip(files: { name: string; content: string }[]): Blob {
    const parts: Uint8Array[] = [];
    const directory: Uint8Array[] = [];
    let offset = 0;

    for (const file of files) {
        const name = encoder.encode(file.name);
        const data = encoder.encode(file.content);
        const checksum = crc32(data);
        const local = header([
            [4, 0x04034b50],
            [2, 20],
            [2, 0x0800],
            [2, 0],
            [2, 0],
            [2, 0x21],
            [4, checksum],
            [4, data.length],
            [4, data.length],
            [2, name.length],
            [2, 0],
        ]);

        directory.push(
            header([
                [4, 0x02014b50],
                [2, 20],
                [2, 20],
                [2, 0x0800],
                [2, 0],
                [2, 0],
                [2, 0x21],
                [4, checksum],
                [4, data.length],
                [4, data.length],
                [2, name.length],
                [2, 0],
                [2, 0],
                [2, 0],
                [2, 0],
                [4, 0],
                [4, offset],
            ]),
            name,
        );
        parts.push(local, name, data);
        offset += local.length + name.length + data.length;
    }

    const directorySize = directory.reduce(
        (total, part) => total + part.length,
        0,
    );
    const end = header([
        [4, 0x06054b50],
        [2, 0],
        [2, 0],
        [2, files.length],
        [2, files.length],
        [4, directorySize],
        [4, offset],
        [2, 0],
    ]);

    return new Blob(
        [...parts, ...directory, end].map((part) => part.buffer as ArrayBuffer),
        {
            type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        },
    );
}

export function createDocx(paragraphs: DocxParagraph[]): Blob {
    return zip([
        { name: '[Content_Types].xml', content: contentTypes },
        { name: '_rels/.rels', content: rootRelationships },
        { name: 'word/document.xml', content: documentXml(paragraphs) },
        {
            name: 'word/_rels/document.xml.rels',
            content: documentRelationships,
        },
        { name: 'word/styles.xml', content: styles },
    ]);
}
