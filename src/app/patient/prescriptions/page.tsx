'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface RxRow {
  id: string;
<<<<<<< HEAD
  patientName?: string;
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  doctorName: string;
  diagnosis: string;
  medicines: { name: string; dosage: string; duration: string }[];
  notes: string;
<<<<<<< HEAD
  createdAt?: string;
}

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars = 76): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

function buildPrescriptionPdfBlob(rx: RxRow): Blob {
  const rxDate = rx.createdAt
    ? new Date(rx.createdAt).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-IN');

  const commands: string[] = [];
  let y = 760;

  const drawText = (text: string, size: number, bold = false, x = 50, step = 18) => {
    if (y < 60) return;
    const font = bold ? '/F2' : '/F1';
    commands.push(`BT ${font} ${size} Tf ${x} ${y} Td (${escapePdfText(text)}) Tj ET`);
    y -= step;
  };

  drawText('DOCTOR SETU - DIGITAL PRESCRIPTION', 16, true, 50, 24);
  commands.push('0.8 w 50 738 m 545 738 l S');
  y = 716;

  drawText(`Prescription Date: ${rxDate}`, 10, false, 50, 16);
  drawText(`Doctor: ${rx.doctorName}`, 12, true, 50, 18);
  if (rx.patientName) {
    drawText(`Patient: ${rx.patientName}`, 11, false, 50, 22);
  } else {
    y -= 6;
  }

  drawText('Diagnosis:', 12, true, 50, 16);
  for (const line of wrapLine(rx.diagnosis || '-', 78)) {
    drawText(line, 11, false, 60, 16);
  }
  y -= 8;

  drawText('Prescribed Medicines:', 12, true, 50, 18);
  rx.medicines.forEach((m, idx) => {
    const medLine = `${idx + 1}. ${m.name}  -  Dosage: ${m.dosage}  |  Duration: ${m.duration}`;
    for (const line of wrapLine(medLine, 76)) {
      drawText(line, 10.5, false, 60, 16);
    }
  });
  y -= 8;

  if (rx.notes?.trim()) {
    drawText('Doctor Notes / Advice:', 12, true, 50, 16);
    for (const line of wrapLine(rx.notes, 78)) {
      drawText(line, 10.5, false, 60, 16);
    }
  }

  const streamContent = commands.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printSinglePrescription(rx: RxRow) {
  const rxDate = rx.createdAt
    ? new Date(rx.createdAt).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-IN');

  const medRows = rx.medicines
    .map(
      (m, i) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;">${i + 1}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;font-weight:600;">${escapeHtml(m.name)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;">${escapeHtml(m.dosage)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;">${escapeHtml(m.duration)}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
  <html>
    <head>
      <title>Prescription - ${escapeHtml(rx.doctorName)}</title>
      <style>
        body { font-family: Arial, sans-serif; color: #0f172a; padding: 32px; max-width: 720px; margin: 0 auto; }
        .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #166534; padding-bottom: 14px; margin-bottom: 18px; }
        .brand { font-size: 20px; font-weight: 800; color: #166534; }
        .meta { font-size: 13px; color: #475569; margin-top: 4px; }
        .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 16px; margin-bottom: 16px; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 14px; }
        th { text-align: left; padding: 8px 10px; background: #f1f5f9; border-bottom: 1px solid #cbd5e1; font-size: 12px; text-transform: uppercase; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="brand">Doctor Setu — Prescription</div>
          <div class="meta">Prescribed by <strong>${escapeHtml(rx.doctorName)}</strong></div>
          ${rx.patientName ? `<div class="meta">Patient: <strong>${escapeHtml(rx.patientName)}</strong></div>` : ''}
        </div>
        <div class="meta">Date: <strong>${escapeHtml(rxDate)}</strong></div>
      </div>
      <div class="box">
        <div style="font-size:12px;text-transform:uppercase;color:#64748b;font-weight:700;">Diagnosis</div>
        <div style="font-size:15px;font-weight:700;margin-top:4px;">${escapeHtml(rx.diagnosis)}</div>
      </div>
      <div class="box">
        <div style="font-size:12px;text-transform:uppercase;color:#64748b;font-weight:700;">Medicines</div>
        <table>
          <thead><tr><th>#</th><th>Medicine</th><th>Dosage</th><th>Duration</th></tr></thead>
          <tbody>${medRows}</tbody>
        </table>
      </div>
      ${
        rx.notes?.trim()
          ? `<div class="box"><div style="font-size:12px;text-transform:uppercase;color:#64748b;font-weight:700;">Doctor Notes / Advice</div><div style="font-size:14px;margin-top:4px;">${escapeHtml(rx.notes)}</div></div>`
          : ''
      }
    </body>
  </html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (doc) {
    doc.open();
    doc.write(html);
    doc.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
  }
  setTimeout(() => {
    document.body.removeChild(iframe);
  }, 1500);
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
}

export default function PatientPrescriptionsPage() {
  const [rows, setRows] = useState<RxRow[]>([]);

  useEffect(() => {
    fetch('/api/patient/prescriptions')
      .then((res) => res.json())
      .then((json: { success: boolean; data: RxRow[] | null }) => {
        if (json.success && json.data) setRows(json.data);
      });
  }, []);

<<<<<<< HEAD
  const downloadPdf = (rx: RxRow) => {
    const blob = buildPrescriptionPdfBlob(rx);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prescription-${rx.id.slice(-6)}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Prescriptions</h1>
          <p className={styles.pageSubtitle}>View, print, or directly download your doctor prescriptions as PDF.</p>
        </div>
=======
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Prescriptions</h1>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      </div>
      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No prescriptions issued yet.</p>
        ) : (
          rows.map((r) => (
<<<<<<< HEAD
            <div
              key={r.id}
              style={{
                padding: '1rem 0',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.85rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <strong>{r.doctorName}</strong>
                  {r.createdAt && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      • Prescribed on {new Date(r.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.88rem', marginTop: '0.2rem' }}>
                  Diagnosis: <strong>{r.diagnosis}</strong>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {r.medicines.map((m) => `${m.name} (${m.dosage} for ${m.duration})`).join(' | ')}
                </div>
                {r.notes && (
                  <div style={{ fontSize: '0.82rem', marginTop: '0.25rem' }}>Notes: {r.notes}</div>
                )}
              </div>
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  onClick={() => downloadPdf(r)}
                >
                  Download PDF
                </button>
                <button
                  type="button"
                  className={styles.btn}
                  onClick={() => printSinglePrescription(r)}
                >
                  Print
                </button>
              </div>
=======
            <div key={r.id} style={{ padding: '0.9rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{r.doctorName}</strong> — Diagnosis: {r.diagnosis}
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {r.medicines.map((m) => `${m.name} (${m.dosage} for ${m.duration})`).join(' | ')}
                </div>
                {r.notes && <div style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>Notes: {r.notes}</div>}
              </div>
              <button type="button" className={styles.btn} onClick={() => window.print()}>
                Print / Save PDF
              </button>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            </div>
          ))
        )}
      </div>
    </div>
  );
}
<<<<<<< HEAD
=======

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
