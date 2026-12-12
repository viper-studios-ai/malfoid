/**
 * Build an editable Malfoid story outline as a dependency-free DOCX Blob.
 * The DOCX package uses uncompressed ZIP entries for a small, synchronous export.
 */
function makeOutlineDocx(books, date = new Date()) {
  const enc = new TextEncoder()
  const mime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  const safeDate = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date()
  const items = Array.isArray(books) ? books : []

  const xml = value => String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "\uFFFD")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")

  const runText = value => {
    const parts = String(value ?? "").split("\t")
    return parts.map((part, index) =>
      `${index ? "<w:r><w:tab/></w:r>" : ""}<w:r><w:t xml:space="preserve">${xml(part)}</w:t></w:r>`
    ).join("")
  }

  const paragraph = (text, style = "Normal", properties = "") =>
    `<w:p><w:pPr><w:pStyle w:val="${style}"/>${properties}</w:pPr>${runText(text)}</w:p>`

  const noteParagraphs = text => String(text ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map(line => paragraph(line))
    .join("")

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(safeDate)

  const content = [
    paragraph("Story outline", "Title"),
    paragraph(`Malfoid story planner  •  ${formattedDate}`, "Subtitle")
  ]

  items.forEach((book, bookIndex) => {
    const number = String(book?.number ?? "").trim()
    const title = String(book?.title ?? "").trim()
    const bookLabel = number ? `Book ${number}` : "Book"
    const bookText = title ? `${bookLabel}\t${title}` : bookLabel
    const pageBreak = bookIndex ? "<w:pageBreakBefore/>" : ""
    content.push(paragraph(bookText, "Heading1", pageBreak))

    const addSection = (heading, entries) => {
      if (!Array.isArray(entries) || !entries.length) return
      content.push(paragraph(heading, "Heading2"))
      entries.forEach(entry => {
        content.push(paragraph(entry?.name ?? "", "Heading3"))
        content.push(noteParagraphs(entry?.text ?? ""))
      })
    }

    addSection("Locations", book?.locations)
    addSection("Characters", book?.characters)
  })

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${content.join("")}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1152" w:right="1224" w:bottom="1152" w:left="1224" w:header="720" w:footer="720" w:gutter="0"/>
      <w:cols w:space="720"/>
      <w:docGrid w:linePitch="360"/>
    </w:sectPr>
  </w:body>
</w:document>`

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:eastAsia="Georgia" w:cs="Georgia"/><w:color w:val="24332E"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault>
    <w:pPrDefault><w:pPr><w:widowControl/><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/><w:qFormat/>
    <w:pPr><w:widowControl/><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:eastAsia="Georgia" w:cs="Georgia"/><w:color w:val="24332E"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Title">
    <w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Subtitle"/><w:qFormat/>
    <w:pPr><w:keepNext/><w:spacing w:before="0" w:after="65"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:b/><w:color w:val="000000"/><w:kern w:val="28"/><w:sz w:val="64"/><w:szCs w:val="64"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Subtitle">
    <w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:next w:val="Heading1"/><w:qFormat/>
    <w:pPr><w:spacing w:before="0" w:after="180"/></w:pPr>
    <w:rPr><w:i/><w:color w:val="6E786F"/><w:sz w:val="19"/><w:szCs w:val="19"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Heading2"/><w:uiPriority w:val="9"/><w:qFormat/>
    <w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="320" w:after="180"/><w:outlineLvl w:val="0"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:b/><w:color w:val="173F36"/><w:sz w:val="42"/><w:szCs w:val="42"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Heading3"/><w:uiPriority w:val="9"/><w:qFormat/>
    <w:pPr><w:keepNext/><w:keepLines/><w:pBdr><w:bottom w:val="single" w:sz="5" w:space="5" w:color="D8C5A4"/></w:pBdr><w:spacing w:before="260" w:after="110"/><w:outlineLvl w:val="1"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:b/><w:color w:val="355E52"/><w:sz w:val="29"/><w:szCs w:val="29"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading3">
    <w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="9"/><w:qFormat/>
    <w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="190" w:after="45"/><w:outlineLvl w:val="2"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/><w:b/><w:color w:val="8B6537"/><w:sz w:val="23"/><w:szCs w:val="23"/></w:rPr>
  </w:style>
</w:styles>`

  const coreDate = safeDate.toISOString()
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`,
    "word/document.xml": documentXml,
    "word/styles.xml": stylesXml,
    "word/_rels/document.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`,
    "docProps/core.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>Story outline</dc:title><dc:creator>Malfoid story planner</dc:creator><cp:lastModifiedBy>Malfoid story planner</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${coreDate}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${coreDate}</dcterms:modified>
</cp:coreProperties>`,
    "docProps/app.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Malfoid story planner</Application><AppVersion>1.0</AppVersion></Properties>`
  }

  // CRC-32 and little-endian writers used by the stored ZIP package.
  const crcTable = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1
    crcTable[n] = c >>> 0
  }
  const crc32 = bytes => {
    let c = 0xFFFFFFFF
    for (const byte of bytes) c = crcTable[(c ^ byte) & 0xFF] ^ (c >>> 8)
    return (c ^ 0xFFFFFFFF) >>> 0
  }
  const u16 = value => new Uint8Array([value & 255, value >>> 8 & 255])
  const u32 = value => new Uint8Array([value & 255, value >>> 8 & 255, value >>> 16 & 255, value >>> 24 & 255])
  const join = parts => {
    const output = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
    let offset = 0
    for (const part of parts) {
      output.set(part, offset)
      offset += part.length
    }
    return output
  }

  const year = Math.min(2107, Math.max(1980, safeDate.getFullYear()))
  const dosTime = safeDate.getHours() << 11 | safeDate.getMinutes() << 5 | safeDate.getSeconds() >> 1
  const dosDate = year - 1980 << 9 | safeDate.getMonth() + 1 << 5 | safeDate.getDate()
  const local = []
  const central = []
  let offset = 0

  Object.entries(files).forEach(([name, source]) => {
    const nameBytes = enc.encode(name)
    const data = enc.encode(source)
    const crc = crc32(data)
    const localHeader = join([
      u32(0x04034B50), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate),
      u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0), nameBytes
    ])
    local.push(localHeader, data)
    central.push(join([
      u32(0x02014B50), u16(20), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate),
      u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0), u16(0),
      u16(0), u16(0), u32(0), u32(offset), nameBytes
    ]))
    offset += localHeader.length + data.length
  })

  const centralSize = central.reduce((sum, part) => sum + part.length, 0)
  const end = join([
    u32(0x06054B50), u16(0), u16(0), u16(central.length), u16(central.length),
    u32(centralSize), u32(offset), u16(0)
  ])

  return new Blob([...local, ...central, end], { type: mime })
}
