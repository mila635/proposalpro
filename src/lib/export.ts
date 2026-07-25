import { type Proposal, type ProposalSection } from "./supabase";

function buildFullContent(proposal: Proposal, sections: ProposalSection[]): string {
  const parts: string[] = [];
  parts.push(`# ${proposal.title || "Untitled Proposal"}`);
  parts.push("");
  if (proposal.client_name) {
    parts.push(`**Client:** ${proposal.client_name}`);
  }
  if (proposal.value != null) {
    parts.push(`**Value:** $${proposal.value.toLocaleString()}`);
  }
  if (proposal.due_date) {
    parts.push(`**Due Date:** ${proposal.due_date}`);
  }
  parts.push("");
  if (proposal.content) {
    parts.push(proposal.content);
    parts.push("");
  }
  const sorted = [...sections].sort((a, b) => a.position - b.position);
  for (const section of sorted) {
    parts.push(`## ${section.title}`);
    parts.push("");
    parts.push(section.content);
    parts.push("");
  }
  return parts.join("\n");
}

export function exportAsMarkdown(
  proposal: Proposal,
  sections: ProposalSection[],
): void {
  const content = buildFullContent(proposal, sections);
  const blob = new Blob([content], { type: "text/markdown" });
  downloadBlob(blob, `${slugify(proposal.title)}.md`);
}

export async function exportAsPdf(
  proposal: Proposal,
  sections: ProposalSection[],
): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const margin = 56;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const addHeading = (text: string, size: number, bold: boolean) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, maxWidth);
    for (const line of lines) {
      if (y > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += size * 1.4;
    }
    y += 6;
  };

  const addParagraph = (text: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const paragraphs = text.split("\n");
    for (const para of paragraphs) {
      const lines = doc.splitTextToSize(para || " ", maxWidth);
      for (const line of lines) {
        if (y > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.text(line, margin, y);
        y += 16;
      }
    }
    y += 8;
  };

  addHeading(proposal.title || "Untitled Proposal", 22, true);

  const meta: string[] = [];
  if (proposal.client_name) meta.push(`Client: ${proposal.client_name}`);
  if (proposal.value != null) meta.push(`Value: $${proposal.value.toLocaleString()}`);
  if (proposal.due_date) meta.push(`Due: ${proposal.due_date}`);
  if (meta.length) {
    doc.setFontSize(11);
    doc.setFont("helvetica", "italic");
    for (const m of meta) {
      doc.text(m, margin, y);
      y += 16;
    }
    y += 12;
  }

  if (proposal.content) {
    addParagraph(proposal.content);
  }

  const sorted = [...sections].sort((a, b) => a.position - b.position);
  for (const section of sorted) {
    addHeading(section.title, 14, true);
    addParagraph(section.content);
  }

  doc.save(`${slugify(proposal.title)}.pdf`);
}

export async function exportAsDocx(
  proposal: Proposal,
  sections: ProposalSection[],
): Promise<void> {
  const docx = await import("docx");
  const { Document, Packer, Paragraph, HeadingLevel, TextRun } = docx;

  const children: InstanceType<typeof Paragraph>[] = [];

  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_ONE,
      children: [new TextRun({ text: proposal.title || "Untitled Proposal", bold: true })],
    }),
  );

  const meta: string[] = [];
  if (proposal.client_name) meta.push(`Client: ${proposal.client_name}`);
  if (proposal.value != null) meta.push(`Value: $${proposal.value.toLocaleString()}`);
  if (proposal.due_date) meta.push(`Due: ${proposal.due_date}`);
  if (meta.length) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: meta.join("  |  "), italics: true })],
      }),
    );
  }
  children.push(new Paragraph({ children: [] }));

  if (proposal.content) {
    for (const para of proposal.content.split("\n")) {
      children.push(new Paragraph({ children: [new TextRun({ text: para })] }));
    }
  }

  const sorted = [...sections].sort((a, b) => a.position - b.position);
  for (const section of sorted) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_TWO,
        children: [new TextRun({ text: section.title, bold: true })],
      }),
    );
    for (const para of section.content.split("\n")) {
      children.push(new Paragraph({ children: [new TextRun({ text: para })] }));
    }
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, `${slugify(proposal.title)}.docx`);
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "proposal"
  );
}
