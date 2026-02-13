import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import React from 'react';
import { createRoot } from 'react-dom/client';
import LabFormInvoiceTemplate from '../components/LabFormInvoiceTemplate';

export async function generateLabFormPdf(filename: string = 'VetSureLab-Form.pdf'): Promise<void> {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '595px';
  container.style.backgroundColor = '#fff';
  document.body.appendChild(container);

  const root = createRoot(container);
  root.render(<LabFormInvoiceTemplate />);

  await new Promise((r) => setTimeout(r, 400));

  const canvas = await html2canvas(container, { scale: 2, useCORS: true, logging: false });
  const img = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgW = pageW;
  const imgH = (canvas.height * pageW) / canvas.width;
  const scale = imgH > pageH ? pageH / imgH : 1;
  pdf.addImage(img, 'PNG', 0, 0, imgW * scale, imgH * scale);
  pdf.save(filename);

  root.unmount();
  document.body.removeChild(container);
}
