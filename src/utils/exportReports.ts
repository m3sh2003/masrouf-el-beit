import * as XLSX from 'xlsx';
import {
  MISC_CATEGORY,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import {
  formatDateHeaderArabic,
  formatEGP,
  formatMonthArabic,
  formatNumber,
  formatTimeArabic,
  toLocalDateKey,
  type CategorySummaryRow,
} from './format';
import { shareOrDownloadFile } from './shareFile';

export interface MonthlyExportData {
  monthKey: string;
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  remaining: number;
  monthSavingsAdded?: number;
  monthSavingsWithdrawn?: number;
  savingsBalance: number;
  currencySymbol: string;
  breakdown: CategorySummaryRow[];
  transactions: Transaction[];
  categoriesMap: Map<string, ExpenseCategory>;
}

export async function exportMonthToXlsx(
  data: MonthlyExportData,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const monthTitle = formatMonthArabic(data.monthKey);
  const wb = XLSX.utils.book_new();
  wb.Workbook = { Views: [{ RTL: true }] };

  // Sheet 1: Monthly Summary + Category Breakdown
  const sym = data.currencySymbol || 'ج.م';
  const summaryRows: (string | number)[][] = [
    ['تقرير مصروف البيت', monthTitle],
    [],
    ['البند', `القيمة (${sym})`],
    ['إجمالي المصروف المستلم', Math.round(data.monthIncome * 100) / 100],
  ];

  if (data.carryOverEnabled && data.carriedOver !== 0) {
    summaryRows.push([
      'مرحل من الشهر السابق',
      Math.round(data.carriedOver * 100) / 100,
    ]);
  }

  if (data.monthSavingsWithdrawn && data.monthSavingsWithdrawn > 0) {
    summaryRows.push([
      'مسحوب من التحويش',
      Math.round(data.monthSavingsWithdrawn * 100) / 100,
    ]);
  }

  summaryRows.push(
    ['إجمالي اللي اتصرف فعلياً', Math.round(data.totalSpent * 100) / 100],
  );

  if (data.monthSavingsAdded && data.monthSavingsAdded > 0) {
    summaryRows.push([
      'محجوز للتحويش هذا الشهر',
      Math.round(data.monthSavingsAdded * 100) / 100,
    ]);
  }

  summaryRows.push(
    ['المتبقي حالياً', Math.round(data.remaining * 100) / 100],
    ['رصيد التحويش المتراكم', Math.round(data.savingsBalance * 100) / 100],
    [],
    ['تفاصيل المصاريف حسب البند', `المبلغ (${sym})`, 'النسبة (%)', 'عدد العمليات'],
  );

  for (const row of data.breakdown) {
    summaryRows.push([
      row.category.name,
      Math.round(row.total * 100) / 100,
      `${row.percentage.toFixed(1)}%`,
      row.count,
    ]);
  }

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary['!views'] = [{ RTL: true }];
  wsSummary['!cols'] = [{ wch: 28 }, { wch: 18 }, { wch: 14 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'ملخص الشهر');

  // Sheet 2: Full Chronological Transactions Ledger
  const sortedTxs = [...data.transactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  const ledgerRows: (string | number)[][] = [
    ['التاريخ', 'الوقت', 'النوع', 'البند / طريقة الاستلام', `المبلغ (${sym})`, 'ملاحظة'],
  ];

  for (const tx of sortedTxs) {
    const dateStr = toLocalDateKey(tx.timestamp);
    const timeStr = formatTimeArabic(tx.timestamp);
    const typeLabel =
      tx.type === 'income'
        ? tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
          ? 'سحب تحويش'
          : 'مستلم'
        : 'مصروف';
    const catOrMethod =
      tx.type === 'income'
        ? tx.paymentMethod || 'كاش'
        : (data.categoriesMap.get(tx.categoryId || MISC_CATEGORY.id)?.name ??
          MISC_CATEGORY.name);

    ledgerRows.push([
      dateStr,
      timeStr,
      typeLabel,
      catOrMethod,
      Math.round(tx.amount * 100) / 100,
      tx.note || '',
    ]);
  }

  const wsLedger = XLSX.utils.aoa_to_sheet(ledgerRows);
  wsLedger['!views'] = [{ RTL: true }];
  wsLedger['!cols'] = [
    { wch: 14 },
    { wch: 12 },
    { wch: 10 },
    { wch: 26 },
    { wch: 15 },
    { wch: 32 },
  ];
  XLSX.utils.book_append_sheet(wb, wsLedger, 'سجل العمليات');

  const arrayBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  return shareOrDownloadFile(
    blob,
    `masrouf-el-beit-${data.monthKey}.xlsx`,
    `تقرير مصروف البيت - ${monthTitle}`,
  );
}

// --- Pure JS JPEG-to-PDF 1.4 Builder (A4 Portrait, Multi-Page, Arabic-perfect via Canvas) ---

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function buildPdfFromJpegPages(
  pages: { jpegBytes: Uint8Array; widthPx: number; heightPx: number }[],
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let byteOffset = 0;
  const offsets: number[] = [];

  const pushBytes = (arr: Uint8Array) => {
    chunks.push(arr);
    byteOffset += arr.length;
  };
  const pushText = (str: string) => {
    pushBytes(encoder.encode(str));
  };

  pushText('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const pageCount = pages.length;
  // Object layout:
  // 1: Catalog
  // 2: Pages
  // For each page i (0..pageCount-1):
  //   pageObj = 3 + i*3
  //   contentObj = 4 + i*3
  //   imageObj = 5 + i*3
  const pageObjIds: number[] = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjIds.push(3 + i * 3);
  }

  // 1: Catalog
  offsets[1] = byteOffset;
  pushText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets[2] = byteOffset;
  pushText(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`,
  );

  // A4 in points: 595.28 x 841.89
  const a4W = 595.28;
  const a4H = 841.89;

  for (let i = 0; i < pageCount; i++) {
    const pageId = 3 + i * 3;
    const contentId = 4 + i * 3;
    const imgId = 5 + i * 3;
    const { jpegBytes, widthPx, heightPx } = pages[i];

    const contentStream = `q\n${a4W.toFixed(2)} 0 0 ${a4H.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;

    // Page object
    offsets[pageId] = byteOffset;
    pushText(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${a4W} ${a4H}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    );

    // Content stream object
    offsets[contentId] = byteOffset;
    pushText(
      `${contentId} 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`,
    );

    // Image XObject
    offsets[imgId] = byteOffset;
    pushText(
      `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${widthPx} /Height ${heightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,
    );
    pushBytes(jpegBytes);
    pushText('\nendstream\nendobj\n');
  }

  const totalObjs = 2 + pageCount * 3;
  const xrefOffset = byteOffset;
  pushText(`xref\n0 ${totalObjs + 1}\n`);
  pushText('0000000000 65535 f \n');
  for (let id = 1; id <= totalObjs; id++) {
    pushText(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
  }
  pushText(
    `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`,
  );

  const merged = new Uint8Array(byteOffset);
  let pos = 0;
  for (const chunk of chunks) {
    merged.set(chunk, pos);
    pos += chunk.length;
  }
  return new Blob([merged], { type: 'application/pdf' });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function exportMonthToPdf(
  data: MonthlyExportData,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const W = 1240;
  const H = 1754;
  const MARGIN = 64;
  const CONTENT_W = W - MARGIN * 2;
  const FONT = '"Cairo", system-ui, -apple-system, sans-serif';
  const monthTitle = formatMonthArabic(data.monthKey);

  const createPageCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.direction = 'rtl';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    return { canvas, ctx };
  };

  const pages: HTMLCanvasElement[] = [];
  let { canvas, ctx } = createPageCanvas();
  pages.push(canvas);

  const finalizePage = (pageIndex: number) => {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 20px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      `مصروف البيت • ${monthTitle} • صفحة ${pageIndex}`,
      W / 2,
      H - 34,
    );
    ctx.restore();
  };

  const ensureSpace = (neededHeight: number, currentY: number): number => {
    if (currentY + neededHeight <= H - 80) return currentY;
    finalizePage(pages.length);
    const next = createPageCanvas();
    canvas = next.canvas;
    ctx = next.ctx;
    pages.push(canvas);

    // Compact continuation header
    ctx.fillStyle = '#0F766E';
    ctx.font = `700 24px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(`تقرير مصروف البيت — ${monthTitle} (تابع)`, W - MARGIN, 64);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(MARGIN, 84);
    ctx.lineTo(W - MARGIN, 84);
    ctx.stroke();
    return 118;
  };

  // --- Header Banner ---
  drawRoundedRect(ctx, MARGIN, 48, CONTENT_W, 132, 24);
  ctx.fillStyle = '#0F766E';
  ctx.fill();

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 40px ${FONT}`;
  ctx.fillText(`تقرير مصروف البيت — ${monthTitle}`, W - MARGIN - 36, 108);

  ctx.fillStyle = '#CCFBF1';
  ctx.font = `500 22px ${FONT}`;
  ctx.fillText(
    `تاريخ الاستخراج: ${formatDateHeaderArabic(toLocalDateKey(new Date().toISOString()))} • ${formatTimeArabic(new Date().toISOString())}`,
    W - MARGIN - 36,
    150,
  );

  let y = 210;

  // --- Summary Cards (3 columns) ---
  const sym = data.currencySymbol || 'ج.م';
  const cardGap = 20;
  const cardW = (CONTENT_W - cardGap * 2) / 3;
  const cards = [
    {
      label: 'المتبقي حالياً',
      value: formatEGP(data.remaining, sym),
      bg: data.remaining >= 0 ? '#F0FDFA' : '#FFF1F2',
      border: data.remaining >= 0 ? '#99F6E4' : '#FECDD3',
      color: data.remaining >= 0 ? '#0F766E' : '#BE123C',
    },
    {
      label: 'إجمالي اللي اتصرف',
      value: formatEGP(data.totalSpent, sym),
      bg: '#FFF1F2',
      border: '#FECDD3',
      color: '#BE123C',
    },
    {
      label:
        data.carryOverEnabled && data.carriedOver !== 0
          ? `المستلم (+ مرحل ${formatNumber(data.carriedOver)})`
          : 'إجمالي المستلم',
      value: formatEGP(data.monthIncome, sym),
      bg: '#ECFDF5',
      border: '#A7F3D0',
      color: '#047857',
    },
  ];

  cards.forEach((card, idx) => {
    const cx = MARGIN + idx * (cardW + cardGap);
    drawRoundedRect(ctx, cx, y, cardW, 122, 20);
    ctx.fillStyle = card.bg;
    ctx.fill();
    ctx.strokeStyle = card.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#475569';
    ctx.font = `600 20px ${FONT}`;
    ctx.fillText(card.label, cx + cardW - 24, y + 46);

    ctx.fillStyle = card.color;
    ctx.font = `800 30px ${FONT}`;
    ctx.fillText(card.value, cx + cardW - 24, y + 92);
  });

  y += 142;

  if (data.savingsBalance > 0 || (data.monthSavingsAdded ?? 0) > 0 || (data.monthSavingsWithdrawn ?? 0) > 0) {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 56, 14);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.strokeStyle = '#BFDBFE';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1E40AF';
    ctx.font = `700 21px ${FONT}`;
    const savingsDetails: string[] = [];
    if ((data.monthSavingsAdded ?? 0) > 0) {
      savingsDetails.push(`حجز الشهر: ${formatEGP(data.monthSavingsAdded!, sym)}`);
    }
    if ((data.monthSavingsWithdrawn ?? 0) > 0) {
      savingsDetails.push(`سحب الشهر: ${formatEGP(data.monthSavingsWithdrawn!, sym)}`);
    }
    const labelText =
      savingsDetails.length > 0
        ? `رصيد التحويش المتراكم (${savingsDetails.join(' • ')}):`
        : 'رصيد التحويش والادخار المتراكم:';
    ctx.fillText(labelText, W - MARGIN - 24, y + 36);

    ctx.textAlign = 'left';
    ctx.font = `800 24px ${FONT}`;
    ctx.fillText(formatEGP(data.savingsBalance, sym), MARGIN + 24, y + 36);
    y += 76;
  } else {
    y += 18;
  }

  // --- Category Breakdown Section ---
  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = `800 28px ${FONT}`;
  ctx.fillText('توزيع المصاريف حسب البند', W - MARGIN, y);
  y += 22;

  if (data.breakdown.length === 0) {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 72, 16);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.fillStyle = '#64748B';
    ctx.font = `600 22px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد مصروفات مسجلة في هذا الشهر', W / 2, y + 44);
    y += 100;
  } else {
    // Table Header
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 50, 12);
    ctx.fillStyle = '#F1F5F9';
    ctx.fill();

    ctx.fillStyle = '#334155';
    ctx.font = `700 20px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText('البند', W - MARGIN - 24, y + 32);
    ctx.textAlign = 'center';
    ctx.fillText('العمليات', MARGIN + 340, y + 32);
    ctx.fillText('النسبة', MARGIN + 200, y + 32);
    ctx.textAlign = 'left';
    ctx.fillText('الإجمالي', MARGIN + 24, y + 32);
    y += 58;

    for (const row of data.breakdown) {
      y = ensureSpace(56, y);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(MARGIN, y, CONTENT_W, 50);

      // Colored dot
      ctx.beginPath();
      ctx.arc(W - MARGIN - 24, y + 25, 8, 0, Math.PI * 2);
      ctx.fillStyle = row.category.color;
      ctx.fill();

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = `700 21px ${FONT}`;
      ctx.fillText(row.category.name, W - MARGIN - 46, y + 32);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = `600 20px ${FONT}`;
      ctx.fillText(String(row.count), MARGIN + 340, y + 32);

      ctx.fillStyle = row.category.textColor;
      ctx.font = `700 20px ${FONT}`;
      ctx.fillText(`${row.percentage.toFixed(1)}%`, MARGIN + 200, y + 32);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = `800 21px ${FONT}`;
      ctx.fillText(formatEGP(row.total, sym), MARGIN + 24, y + 32);

      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(MARGIN, y + 50);
      ctx.lineTo(W - MARGIN, y + 50);
      ctx.stroke();
      y += 52;
    }
    y += 28;
  }

  // --- Transactions Ledger Table ---
  y = ensureSpace(130, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = `800 28px ${FONT}`;
  ctx.fillText(`سجل العمليات (${data.transactions.length})`, W - MARGIN, y);
  y += 22;

  const sortedTxs = [...data.transactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  if (sortedTxs.length === 0) {
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 72, 16);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.fillStyle = '#64748B';
    ctx.font = `600 22px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('لا توجد عمليات مسجلة في هذا الشهر', W / 2, y + 44);
  } else {
    const drawLedgerHeader = (topY: number) => {
      drawRoundedRect(ctx, MARGIN, topY, CONTENT_W, 48, 12);
      ctx.fillStyle = '#F1F5F9';
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.font = `700 19px ${FONT}`;
      ctx.textAlign = 'right';
      ctx.fillText('البند / البيان', W - MARGIN - 20, topY + 31);
      ctx.fillText('الملاحظة', W - MARGIN - 360, topY + 31);
      ctx.textAlign = 'center';
      ctx.fillText('التاريخ والوقت', MARGIN + 280, topY + 31);
      ctx.textAlign = 'left';
      ctx.fillText('المبلغ', MARGIN + 20, topY + 31);
    };

    drawLedgerHeader(y);
    y += 54;

    for (const tx of sortedTxs) {
      const beforeY = y;
      y = ensureSpace(56, y);
      if (y < beforeY) {
        drawLedgerHeader(y);
        y += 54;
      }

      const isIncome = tx.type === 'income';
      const title = isIncome
        ? tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
          ? 'سحب من التحويش'
          : `استلام (${tx.paymentMethod || 'كاش'})`
        : (data.categoriesMap.get(tx.categoryId || MISC_CATEGORY.id)?.name ??
          MISC_CATEGORY.name);
      const dateTime = `${toLocalDateKey(tx.timestamp)} • ${formatTimeArabic(tx.timestamp)}`;
      const noteText = (tx.note || '—').slice(0, 34);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = `700 20px ${FONT}`;
      ctx.fillText(title, W - MARGIN - 20, y + 32);

      ctx.fillStyle = '#64748B';
      ctx.font = `500 19px ${FONT}`;
      ctx.fillText(noteText, W - MARGIN - 360, y + 32);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = `500 18px ${FONT}`;
      ctx.fillText(dateTime, MARGIN + 280, y + 32);

      ctx.textAlign = 'left';
      ctx.fillStyle = isIncome ? '#059669' : '#E11D48';
      ctx.font = `800 20px ${FONT}`;
      ctx.fillText(
        `${isIncome ? '+' : '-'} ${formatEGP(tx.amount, sym)}`,
        MARGIN + 20,
        y + 32,
      );

      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(MARGIN, y + 50);
      ctx.lineTo(W - MARGIN, y + 50);
      ctx.stroke();
      y += 52;
    }
  }

  finalizePage(pages.length);

  const jpegPages = pages.map((pageCanvas) => {
    const dataUrl = pageCanvas.toDataURL('image/jpeg', 0.92);
    const base64 = dataUrl.split(',')[1] ?? '';
    return {
      jpegBytes: base64ToBytes(base64),
      widthPx: pageCanvas.width,
      heightPx: pageCanvas.height,
    };
  });

  const pdfBlob = buildPdfFromJpegPages(jpegPages);
  return shareOrDownloadFile(
    pdfBlob,
    `masrouf-el-beit-${data.monthKey}.pdf`,
    `تقرير مصروف البيت PDF - ${monthTitle}`,
  );
}
