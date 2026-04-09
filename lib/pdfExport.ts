import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';
import type { Ariza, Fuqaro, Uy } from '@/services/data/mock-data';

type Lang = 'uz' | 'ru';

const translations = {
  uz: {
    report: 'Hisobot',
    applications_report: 'Arizalar Hisoboti',
    citizens_report: 'Fuqarolar Hisoboti',
    houses_report: 'Uylar Hisoboti',
    dashboard_report: 'Dashboard Hisoboti',
    date: 'Sana',
    total: 'Jami',
    status_breakdown: 'Status bo\'yicha',
    under_review: 'Ko\'rib chiqilmoqda',
    approved: 'Tasdiqlandi',
    rejected: 'Rad etildi',
    full_name: 'F.I.O',
    district: 'Tuman',
    status: 'Holat',
    application_date: 'Ariza sanasi',
    type: 'Turi',
    jshshir: 'JShShIR',
    phone: 'Telefon',
    social_status: 'Ijtimoiy holat',
    applications_count: 'Arizalar soni',
    house_name: 'Uy nomi',
    address: 'Manzil',
    owner: 'Egasi',
    contract_date: 'Shartnoma muddati',
    rooms: 'Xonalar',
    area: 'Maydon',
    occupied: 'Band',
    vacant: 'Bo\'sh',
    expiring_soon: 'Muddat yaqin',
    residential: 'Jiloy',
    non_residential: 'Nejiloy',
    system_footer: 'IjtimoiyUy AI tizimi',
    generated_at: 'Yaratilgan',
    page: 'Sahifa',
  },
  ru: {
    report: 'Отчёт',
    applications_report: 'Отчёт по заявлениям',
    citizens_report: 'Отчёт по гражданам',
    houses_report: 'Отчёт по домам',
    dashboard_report: 'Отчёт Dashboard',
    date: 'Дата',
    total: 'Всего',
    status_breakdown: 'По статусу',
    under_review: 'На рассмотрении',
    approved: 'Одобрено',
    rejected: 'Отказано',
    full_name: 'Ф.И.О',
    district: 'Район',
    status: 'Статус',
    application_date: 'Дата заявления',
    type: 'Тип',
    jshshir: 'ПИНФЛ',
    phone: 'Телефон',
    social_status: 'Социальный статус',
    applications_count: 'Кол-во заявлений',
    house_name: 'Название дома',
    address: 'Адрес',
    owner: 'Владелец',
    contract_date: 'Срок договора',
    rooms: 'Комнаты',
    area: 'Площадь',
    occupied: 'Занято',
    vacant: 'Свободно',
    expiring_soon: 'Срок истекает',
    residential: 'Жилое',
    non_residential: 'Нежилое',
    system_footer: 'Система IjtimoiyUy AI',
    generated_at: 'Создано',
    page: 'Страница',
  },
};

const t = (key: keyof typeof translations.uz, lang: Lang = 'uz') => {
  return translations[lang][key] || key;
};

const formatDate = (date: Date = new Date()) => {
  return date.toISOString().split('T')[0];
};

const addHeader = (doc: jsPDF, title: string, lang: Lang = 'uz') => {
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(title, 105, 20, { align: 'center' });
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`${t('date', lang)}: ${formatDate()}`, 105, 28, { align: 'center' });
  
  doc.setDrawColor(0, 102, 204);
  doc.setLineWidth(0.5);
  doc.line(20, 32, 190, 32);
};

const addFooter = (doc: jsPDF, lang: Lang = 'uz') => {
  const pageCount = (doc as any).internal.getNumberOfPages();
  
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(128, 128, 128);
    
    doc.text(t('system_footer', lang), 105, 285, { align: 'center' });
    doc.text(
      `${t('generated_at', lang)}: ${new Date().toLocaleString('uz-UZ')}`,
      105,
      290,
      { align: 'center' }
    );
    doc.text(`${t('page', lang)} ${i} / ${pageCount}`, 190, 290, { align: 'right' });
  }
};

const addSummary = (doc: jsPDF, summary: Record<string, string | number>, yPos: number, lang: Lang = 'uz') => {
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(t('status_breakdown', lang), 20, yPos);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  let currentY = yPos + 8;
  
  Object.entries(summary).forEach(([key, value]) => {
    doc.text(`${key}: ${value}`, 25, currentY);
    currentY += 6;
  });
  
  return currentY;
};

export const exportApplicationsPDF = async (
  data: Ariza[],
  lang: Lang = 'uz',
  chartElement?: HTMLElement | null
) => {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const doc = new jsPDF();
  addHeader(doc, t('applications_report', lang), lang);

  // Add chart if provided
  let startY = 40;
  if (chartElement) {
    try {
      const canvas = await html2canvas(chartElement, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      doc.addImage(imgData, 'PNG', 20, startY, imgWidth, imgHeight);
      startY += imgHeight + 10;
    } catch (error) {
      console.error('Failed to add chart:', error);
    }
  }

  // Table data
  const tableData = data.map((a) => [
    a.fuqaroIsm,
    a.tuman,
    a.status === 'korib_chiqilmoqda'
      ? t('under_review', lang)
      : a.status === 'tasdiqlandi'
      ? t('approved', lang)
      : t('rejected', lang),
    a.sana,
  ]);

  autoTable(doc, {
    startY,
    head: [[t('full_name', lang), t('district', lang), t('status', lang), t('application_date', lang)]],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [0, 102, 204], textColor: 255, fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });

  // Summary
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  const summary = {
    [t('total', lang)]: data.length,
    [t('under_review', lang)]: data.filter((a) => a.status === 'korib_chiqilmoqda').length,
    [t('approved', lang)]: data.filter((a) => a.status === 'tasdiqlandi').length,
    [t('rejected', lang)]: data.filter((a) => a.status === 'rad_etildi').length,
  };
  addSummary(doc, summary, finalY, lang);

  addFooter(doc, lang);

  const fileName = `arizalar_hisoboti_${formatDate()}.pdf`;
  doc.save(fileName);
};

export const exportCitizensPDF = async (
  data: Fuqaro[],
  lang: Lang = 'uz',
  chartElement?: HTMLElement | null
) => {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const doc = new jsPDF();
  addHeader(doc, t('citizens_report', lang), lang);

  let startY = 40;
  if (chartElement) {
    try {
      const canvas = await html2canvas(chartElement, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      doc.addImage(imgData, 'PNG', 20, startY, imgWidth, imgHeight);
      startY += imgHeight + 10;
    } catch (error) {
      console.error('Failed to add chart:', error);
    }
  }

  const tableData = data.map((f) => [
    f.ism,
    f.jshshir,
    f.telefon,
    f.tuman,
    f.ijtimoiyHolat,
    f.arizalarSoni.toString(),
  ]);

  autoTable(doc, {
    startY,
    head: [
      [
        t('full_name', lang),
        t('jshshir', lang),
        t('phone', lang),
        t('district', lang),
        t('social_status', lang),
        t('applications_count', lang),
      ],
    ],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [0, 102, 204], textColor: 255, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2 },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });

  const finalY = (doc as any).lastAutoTable.finalY + 10;
  const summary = {
    [t('total', lang)]: data.length,
  };
  addSummary(doc, summary, finalY, lang);

  addFooter(doc, lang);

  const fileName = `fuqarolar_hisoboti_${formatDate()}.pdf`;
  doc.save(fileName);
};

export const exportHousesPDF = async (
  data: Uy[],
  lang: Lang = 'uz',
  chartElement?: HTMLElement | null
) => {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const doc = new jsPDF();
  addHeader(doc, t('houses_report', lang), lang);

  let startY = 40;
  if (chartElement) {
    try {
      const canvas = await html2canvas(chartElement, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      doc.addImage(imgData, 'PNG', 20, startY, imgWidth, imgHeight);
      startY += imgHeight + 10;
    } catch (error) {
      console.error('Failed to add chart:', error);
    }
  }

  const tableData = data.map((u) => [
    u.nomi,
    u.tuman,
    u.tur === 'jiloy' ? t('residential', lang) : t('non_residential', lang),
    u.status === 'band'
      ? t('occupied', lang)
      : u.status === 'bosh'
      ? t('vacant', lang)
      : t('expiring_soon', lang),
    u.egasi || '-',
    `${u.maydon} m²`,
  ]);

  autoTable(doc, {
    startY,
    head: [
      [
        t('house_name', lang),
        t('district', lang),
        t('type', lang),
        t('status', lang),
        t('owner', lang),
        t('area', lang),
      ],
    ],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [0, 102, 204], textColor: 255, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2 },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });

  const finalY = (doc as any).lastAutoTable.finalY + 10;
  const summary = {
    [t('total', lang)]: data.length,
    [t('occupied', lang)]: data.filter((u) => u.status === 'band').length,
    [t('vacant', lang)]: data.filter((u) => u.status === 'bosh').length,
    [t('expiring_soon', lang)]: data.filter((u) => u.status === 'muddat_yaqin').length,
    [t('residential', lang)]: data.filter((u) => u.tur === 'jiloy').length,
    [t('non_residential', lang)]: data.filter((u) => u.tur === 'nejiloy').length,
  };
  addSummary(doc, summary, finalY, lang);

  addFooter(doc, lang);

  const fileName = `uylar_hisoboti_${formatDate()}.pdf`;
  doc.save(fileName);
};

export const exportDashboardPDF = async (
  stats: {
    totalHouses: number;
    occupiedHouses: number;
    vacantHouses: number;
    expiringSoon: number;
    totalCitizens: number;
    totalApplications: number;
  },
  lang: Lang = 'uz',
  chartElement?: HTMLElement | null
) => {
  const doc = new jsPDF();
  addHeader(doc, t('dashboard_report', lang), lang);

  let startY = 40;
  if (chartElement) {
    try {
      const canvas = await html2canvas(chartElement, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      doc.addImage(imgData, 'PNG', 20, startY, imgWidth, imgHeight);
      startY += imgHeight + 10;
    } catch (error) {
      console.error('Failed to add chart:', error);
    }
  }

  const summary = {
    'Umumiy uylar': stats.totalHouses,
    'Band uylar': stats.occupiedHouses,
    "Bo'sh uylar": stats.vacantHouses,
    'Muddat yaqin': stats.expiringSoon,
    'Fuqarolar': stats.totalCitizens,
    'Arizalar': stats.totalApplications,
  };

  addSummary(doc, summary, startY, lang);

  addFooter(doc, lang);

  const fileName = `dashboard_hisoboti_${formatDate()}.pdf`;
  doc.save(fileName);
};
