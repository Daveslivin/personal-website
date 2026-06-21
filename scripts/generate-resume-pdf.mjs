import fs from "node:fs";
import path from "node:path";
import resumeData from "../data/resume.json" with { type: "json" };

const pageWidth = 612;
const pageHeight = 792;
const margin = 46;
const contentWidth = pageWidth - margin * 2;
const bottomMargin = 46;
const logoSize = 24;

function parseJpegDimensions(buffer) {
  let offset = 2;

  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);

    if (
      marker === 0xc0 ||
      marker === 0xc1 ||
      marker === 0xc2 ||
      marker === 0xc3
    ) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      };
    }

    offset += 2 + length;
  }

  throw new Error("Unable to read JPEG dimensions");
}

function loadLogoAssets(experience) {
  const logoPaths = Array.from(
    new Set(experience.map((item) => item.logo).filter(Boolean)),
  );

  return logoPaths.map((logoPath, index) => {
    const filePath = path.resolve("public", logoPath.replace(/^\//, ""));
    const data = fs.readFileSync(filePath);
    const dimensions = parseJpegDimensions(data);

    return {
      id: `Im${index + 1}`,
      path: logoPath,
      data,
      ...dimensions,
    };
  });
}

function normalizeText(value) {
  return String(value)
    .replace(/\u2019/g, "'")
    .replace(/\u2018/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\u2013|\u2014/g, "-")
    .replace(/\u2022/g, "-");
}

function escapePdfText(value) {
  return normalizeText(value)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function approxTextWidth(text, fontSize) {
  return text.length * fontSize * 0.48;
}

function wrapText(text, fontSize, maxWidth) {
  const words = normalizeText(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && approxTextWidth(next, fontSize) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) {
    lines.push(line);
  }

  return lines;
}

class ResumePdf {
  pages = [{ commands: [] }];
  y = pageHeight - margin;
  images;

  constructor(images = []) {
    this.images = images;
  }

  get currentPage() {
    return this.pages[this.pages.length - 1];
  }

  ensureSpace(height) {
    if (this.y - height < bottomMargin) {
      this.pages.push({ commands: [] });
      this.y = pageHeight - margin;
    }
  }

  line(text, x, y, size, font = "regular") {
    const fontName = font === "bold" ? "F2" : "F1";
    this.currentPage.commands.push(
      `BT /${fontName} ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdfText(
        text,
      )}) Tj ET`,
    );
  }

  text(text, options = {}) {
    const size = options.size ?? 10;
    const leading = options.leading ?? size + 3;
    const gapAfter = options.gapAfter ?? 4;
    const indent = options.indent ?? 0;
    const lines = wrapText(text, size, contentWidth - indent);

    this.ensureSpace(lines.length * leading + gapAfter);

    for (const line of lines) {
      this.line(line, margin + indent, this.y, size, options.font);
      this.y -= leading;
    }

    this.y -= gapAfter;
  }

  section(title) {
    this.ensureSpace(24);
    this.y -= 4;
    this.line(title.toUpperCase(), margin, this.y, 9, "bold");
    this.y -= 13;
  }

  rule() {
    this.currentPage.commands.push(
      `${margin.toFixed(2)} ${this.y.toFixed(2)} m ${(pageWidth - margin).toFixed(
        2,
      )} ${this.y.toFixed(2)} l S`,
    );
    this.y -= 10;
  }

  image(imagePath, x, y, width, height) {
    const image = this.images.find((item) => item.path === imagePath);
    if (!image) return;

    this.currentPage.commands.push(
      `q ${width.toFixed(2)} 0 0 ${height.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(
        2,
      )} cm /${image.id} Do Q`,
    );
  }

  jobHeader(job) {
    this.ensureSpace(logoSize + 14);

    if (job.logo) {
      this.image(job.logo, margin, this.y - logoSize + 2, logoSize, logoSize);
    }

    const textX = job.logo ? margin + logoSize + 8 : margin;
    this.line(`${job.company} - ${job.location}`, textX, this.y, 10.5, "bold");
    this.y -= 13;
    this.line(`${job.role} | ${job.period}`, textX, this.y, 9.5, "bold");
    this.y -= 15;
  }

  build() {
    return buildPdf(this.pages, this.images);
  }
}

function buildPdf(pages, images) {
  const objects = [];
  const catalogId = 1;
  const pagesId = 2;
  const regularFontId = 3;
  const boldFontId = 4;
  const firstPageId = 5;
  const contentStartId = firstPageId + pages.length;
  const imageStartId = contentStartId + pages.length;

  objects[catalogId] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[regularFontId] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[boldFontId] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
  objects[pagesId] = `<< /Type /Pages /Kids [${pages
    .map((_, index) => `${firstPageId + index} 0 R`)
    .join(" ")}] /Count ${pages.length} >>`;

  pages.forEach((page, index) => {
    const pageId = firstPageId + index;
    const contentId = contentStartId + index;
    const stream = `0.7 w\n${page.commands.join("\n")}`;
    const xObjectEntries = images
      .map((image, imageIndex) => `/${image.id} ${imageStartId + imageIndex} 0 R`)
      .join(" ");

    objects[pageId] =
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${regularFontId} 0 R /F2 ${boldFontId} 0 R >> /XObject << ${xObjectEntries} >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId] =
      `<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`;
  });

  images.forEach((image, index) => {
    const imageId = imageStartId + index;
    objects[imageId] =
      [
        `<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.data.length} >>\nstream\n`,
        image.data,
        "\nendstream",
      ];
  });

  const chunks = [Buffer.from("%PDF-1.4\n", "latin1")];
  const offsets = [0];
  let byteLength = chunks[0].length;

  function push(value) {
    const buffer = Buffer.isBuffer(value)
      ? value
      : Buffer.from(String(value), "latin1");
    chunks.push(buffer);
    byteLength += buffer.length;
  }

  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = byteLength;
    push(`${id} 0 obj\n`);
    if (Array.isArray(objects[id])) {
      objects[id].forEach(push);
    } else {
      push(objects[id]);
    }
    push("\nendobj\n");
  }

  const xrefOffset = byteLength;
  push(`xref\n0 ${objects.length}\n0000000000 65535 f \n`);

  for (let id = 1; id < objects.length; id += 1) {
    push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
  }

  push(
    `trailer\n<< /Size ${objects.length} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`,
  );

  return Buffer.concat(chunks);
}

function generateResumePdf() {
  const {
    resumeHeader,
    professionalSummary,
    coreSkills,
    experience,
    education,
  } = resumeData;
  const pdf = new ResumePdf(loadLogoAssets(experience));

  pdf.text(resumeHeader.name, { size: 20, font: "bold", leading: 22, gapAfter: 2 });
  pdf.text(resumeHeader.title, { size: 10.5, leading: 13, gapAfter: 2 });
  pdf.text(
    `${resumeHeader.location} | ${resumeHeader.email} | ${resumeHeader.phone} | ${resumeHeader.linkedin}`,
    { size: 9.5, leading: 12, gapAfter: 8 },
  );
  pdf.rule();

  pdf.section("Professional Summary");
  pdf.text(professionalSummary, { size: 9.5, leading: 12, gapAfter: 8 });

  pdf.section("Core Skills");
  for (const group of coreSkills) {
    pdf.text(`${group.label}: ${group.skills.join(", ")}`, {
      size: 9.2,
      leading: 11,
      gapAfter: 2,
    });
  }

  pdf.section("Professional Experience");
  for (const job of experience) {
    pdf.jobHeader(job);
    for (const bullet of job.bullets) {
      pdf.text(`- ${bullet}`, {
        size: 8.9,
        leading: 10.7,
        gapAfter: 1,
        indent: 8,
      });
    }
    pdf.text("", { size: 1, leading: 1, gapAfter: 5 });
  }

  pdf.section("Education");
  for (const item of education) {
    pdf.text(
      `${item.institution} - ${item.degree} | ${item.details.join("; ")} | ${item.period}`,
      { size: 9.5, leading: 12, gapAfter: 2 },
    );
  }

  return pdf.build();
}

const outputPath = path.resolve("public", "resume.pdf");
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, generateResumePdf());
console.log(`Wrote ${outputPath}`);
