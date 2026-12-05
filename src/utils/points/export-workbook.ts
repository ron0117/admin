import * as XLSX from 'xlsx';

export type WorkbookSheet = {
  name: string;
  headers: string[];
  rows: Array<Array<string | number>>;
};

/** 把多张表写成一个 xlsx 并触发下载。 */
export function downloadWorkbook(filename: string, sheets: WorkbookSheet[]) {
  const workbook = XLSX.utils.book_new();
  for (const sheet of sheets) {
    const worksheet = XLSX.utils.aoa_to_sheet([sheet.headers, ...sheet.rows]);
    XLSX.utils.book_append_sheet(workbook, worksheet, sheet.name.slice(0, 31));
  }
  const name = filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`;
  XLSX.writeFile(workbook, name);
}
