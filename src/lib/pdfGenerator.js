// PDF generation using jsPDF
// Generates a clean, professional resume PDF

export async function generateResumePDF(resume) {
  const { jsPDF } = await import('jspdf');
  
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = 210;
  const pageH = 297;
  const margin = 18;
  const contentW = pageW - margin * 2;
  let y = 0;

  // Colors
  const inkColor = [15, 14, 13];
  const goldColor = [170, 120, 50];
  const mutedColor = [107, 101, 96];
  const accentColor = [74, 124, 89];
  const lightBg = [248, 244, 237];

  // Helper: set font
  const setFont = (style = 'normal', size = 10) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
  };

  // Helper: set color
  const setColor = (rgb) => doc.setTextColor(...rgb);

  // Helper: check page break
  const checkPageBreak = (needed = 15) => {
    if (y + needed > pageH - 15) {
      doc.addPage();
      y = 20;
    }
  };

  // Helper: draw section heading
  const sectionHeading = (title) => {
    checkPageBreak(14);
    y += 4;
    setColor(goldColor);
    setFont('normal', 7.5);
    doc.setCharSpace(2);
    doc.text(title.toUpperCase(), margin, y);
    doc.setCharSpace(0);
    y += 3;
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.4);
    doc.line(margin, y, margin + contentW, y);
    y += 5;
    setColor(inkColor);
  };

  // ─── HEADER BLOCK ───────────────────────────────────────────
  // Gold accent bar at top
  doc.setFillColor(...goldColor);
  doc.rect(0, 0, pageW, 2.5, 'F');

  // Left column header background
  doc.setFillColor(...lightBg);
  doc.rect(0, 2.5, 60, pageH, 'F');

  // ─── LEFT SIDEBAR ───────────────────────────────────────────
  const sideX = 6;
  const sideW = 48;
  let sideY = 14;

  // Name & Title in sidebar
  doc.setFillColor(...inkColor);
  doc.setTextColor(...inkColor);
  setFont('bold', 14);
  const nameLines = doc.splitTextToSize(resume.name || 'Your Name', sideW);
  doc.text(nameLines, sideX, sideY);
  sideY += nameLines.length * 6 + 1;

  setColor(goldColor);
  setFont('italic', 8.5);
  const titleLines = doc.splitTextToSize(resume.title || '', sideW);
  doc.text(titleLines, sideX, sideY);
  sideY += titleLines.length * 4.5 + 6;

  // Divider
  doc.setDrawColor(...goldColor);
  doc.setLineWidth(0.3);
  doc.line(sideX, sideY, sideX + sideW, sideY);
  sideY += 7;

  // Contact section
  setColor(goldColor);
  setFont('normal', 6.5);
  doc.setCharSpace(1.5);
  doc.text('CONTACT', sideX, sideY);
  doc.setCharSpace(0);
  sideY += 4;

  const contactItems = [];
  if (resume.contact?.email) contactItems.push({ icon: '✉', text: resume.contact.email });
  if (resume.contact?.phone) contactItems.push({ icon: '✆', text: resume.contact.phone });
  if (resume.contact?.location) contactItems.push({ icon: '⌖', text: resume.contact.location });
  if (resume.contact?.linkedin) contactItems.push({ icon: 'in', text: resume.contact.linkedin });
  if (resume.contact?.website) contactItems.push({ icon: '⊕', text: resume.contact.website });

  contactItems.forEach(item => {
    setColor(mutedColor);
    setFont('normal', 7);
    const lines = doc.splitTextToSize(item.text, sideW - 4);
    doc.text(lines, sideX + 2, sideY);
    sideY += lines.length * 3.8 + 1;
  });

  sideY += 5;

  // Skills
  if (resume.skills) {
    setColor(goldColor);
    setFont('normal', 6.5);
    doc.setCharSpace(1.5);
    doc.text('SKILLS', sideX, sideY);
    doc.setCharSpace(0);
    sideY += 4;

    const skillGroups = [
      { label: 'Technical', items: resume.skills.technical },
      { label: 'Soft Skills', items: resume.skills.soft },
      { label: 'Languages', items: resume.skills.languages },
    ].filter(g => g.items && g.items.length);

    skillGroups.forEach(group => {
      setColor(inkColor);
      setFont('bold', 7);
      doc.text(group.label, sideX + 2, sideY);
      sideY += 3.5;

      group.items.forEach(skill => {
        if (sideY > pageH - 20) return;
        setColor(mutedColor);
        setFont('normal', 6.5);
        const skillLines = doc.splitTextToSize(`• ${skill}`, sideW - 2);
        doc.text(skillLines, sideX + 2, sideY);
        sideY += skillLines.length * 3.5;
      });
      sideY += 2;
    });

    sideY += 3;
  }

  // Certifications in sidebar
  if (resume.certifications && resume.certifications.length) {
    if (sideY < pageH - 40) {
      setColor(goldColor);
      setFont('normal', 6.5);
      doc.setCharSpace(1.5);
      doc.text('CERTIFICATIONS', sideX, sideY);
      doc.setCharSpace(0);
      sideY += 4;

      resume.certifications.forEach(cert => {
        if (sideY > pageH - 20) return;
        setColor(inkColor);
        setFont('bold', 6.5);
        const certLines = doc.splitTextToSize(cert.name, sideW - 2);
        doc.text(certLines, sideX + 2, sideY);
        sideY += certLines.length * 3.5;
        setColor(mutedColor);
        setFont('normal', 6);
        doc.text(`${cert.issuer} · ${cert.year}`, sideX + 2, sideY);
        sideY += 5;
      });
    }
  }

  // ─── RIGHT MAIN CONTENT ─────────────────────────────────────
  const mainX = 68;
  const mainW = pageW - mainX - 12;
  y = 14;

  // Summary
  if (resume.summary) {
    checkPageBreak(20);
    setColor(mutedColor);
    setFont('italic', 8.5);
    const summaryLines = doc.splitTextToSize(resume.summary, mainW);
    doc.text(summaryLines, mainX, y);
    y += summaryLines.length * 5 + 4;

    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.2);
    doc.line(mainX, y, mainX + mainW, y);
    y += 8;
  }

  // Experience
  if (resume.experience && resume.experience.length) {
    // Section label
    setColor(goldColor);
    setFont('normal', 7);
    doc.setCharSpace(2);
    doc.text('EXPERIENCE', mainX, y);
    doc.setCharSpace(0);
    y += 3;
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.35);
    doc.line(mainX, y, mainX + mainW, y);
    y += 5;

    resume.experience.forEach((exp, i) => {
      checkPageBreak(22);

      setColor(inkColor);
      setFont('bold', 9.5);
      doc.text(exp.role || '', mainX, y);

      setColor(goldColor);
      setFont('italic', 8);
      const period = exp.period || '';
      doc.text(period, pageW - 12, y, { align: 'right' });

      y += 5;
      setColor(accentColor);
      setFont('bold', 8);
      doc.text(`${exp.company || ''}${exp.location ? '  ·  ' + exp.location : ''}`, mainX, y);
      y += 5;

      if (exp.achievements && exp.achievements.length) {
        exp.achievements.forEach(ach => {
          checkPageBreak(8);
          setColor(mutedColor);
          setFont('normal', 7.5);
          const achLines = doc.splitTextToSize(`• ${ach}`, mainW - 3);
          doc.text(achLines, mainX + 2, y);
          y += achLines.length * 4 + 0.5;
        });
      }

      if (i < resume.experience.length - 1) y += 5;
    });

    y += 6;
  }

  // Education
  if (resume.education && resume.education.length) {
    checkPageBreak(20);
    setColor(goldColor);
    setFont('normal', 7);
    doc.setCharSpace(2);
    doc.text('EDUCATION', mainX, y);
    doc.setCharSpace(0);
    y += 3;
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.35);
    doc.line(mainX, y, mainX + mainW, y);
    y += 5;

    resume.education.forEach(edu => {
      checkPageBreak(16);
      setColor(inkColor);
      setFont('bold', 9);
      doc.text(`${edu.degree}${edu.field ? ' — ' + edu.field : ''}`, mainX, y);

      setColor(goldColor);
      setFont('normal', 8);
      doc.text(edu.year || '', pageW - 12, y, { align: 'right' });

      y += 5;
      setColor(accentColor);
      setFont('normal', 8);
      doc.text(edu.institution || '', mainX, y);
      if (edu.gpa) {
        setColor(mutedColor);
        doc.text(`GPA: ${edu.gpa}`, pageW - 12, y, { align: 'right' });
      }
      y += 8;
    });

    y += 2;
  }

  // Projects
  if (resume.projects && resume.projects.length) {
    checkPageBreak(20);
    setColor(goldColor);
    setFont('normal', 7);
    doc.setCharSpace(2);
    doc.text('PROJECTS', mainX, y);
    doc.setCharSpace(0);
    y += 3;
    doc.setDrawColor(...goldColor);
    doc.setLineWidth(0.35);
    doc.line(mainX, y, mainX + mainW, y);
    y += 5;

    resume.projects.forEach(proj => {
      checkPageBreak(14);
      setColor(inkColor);
      setFont('bold', 8.5);
      doc.text(proj.name || '', mainX, y);

      if (proj.tech && proj.tech.length) {
        setColor(goldColor);
        setFont('normal', 7);
        doc.text(proj.tech.join(' · '), pageW - 12, y, { align: 'right' });
      }
      y += 4.5;

      if (proj.description) {
        setColor(mutedColor);
        setFont('normal', 7.5);
        const descLines = doc.splitTextToSize(proj.description, mainW);
        doc.text(descLines, mainX, y);
        y += descLines.length * 4 + 4;
      }
    });
  }

  // ─── FOOTER ─────────────────────────────────────────────────
  const totalPages = doc.internal.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFillColor(...goldColor);
    doc.rect(0, pageH - 2, pageW, 2, 'F');
    setColor(mutedColor);
    setFont('normal', 6.5);
    doc.text(`Generated with AI Resume Builder`, pageW / 2, pageH - 5, { align: 'center' });
  }

  const safeName = (resume.name || 'resume').replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  doc.save(`${safeName}_resume.pdf`);
}
