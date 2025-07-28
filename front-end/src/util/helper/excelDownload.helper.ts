import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { getStockColorCode } from './color.helper';

type ColumnDef = {
  key: string;
  label: string;
};

export const exportToStyledExcel = async ({
  filename,
  data,
  columns,
  highlightKeys = [],
}: {
  filename: string;
  data: any[];
  columns: ColumnDef[];
  highlightKeys?: string[];
}) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(filename);

  // Log columns and headers
  console.log('Columns:', columns);
  const headers = columns.map(col => col.label);
  console.log('Headers:', headers);

  // Add header row
  const headerRow = worksheet.addRow(headers);
  console.log('Added Header Row:', headerRow.values);

  // Add data rows with logging
  data.forEach((item, rowIndex) => {
    const rowData = columns.map(col => item[col.key] ?? '');
    console.log(`Row ${rowIndex + 1} Data:`, rowData);

    const row = worksheet.addRow(rowData);

    // For each cell in row, log the value and styling info
    columns.forEach((col, colIndex) => {
      const cell = row.getCell(colIndex + 1);
      const value = item[col.key];
      console.log(`Row ${rowIndex + 1} Col ${col.label} (key: ${col.key}): Value =`, value);

      cell.value = value ?? '';

      if (highlightKeys.includes(col.key)) {
        const bgColor = getStockColorCode(Number(value));
        console.log(`Row ${rowIndex + 1} Col ${col.label} highlight color:`, bgColor);

        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: bgColor },
        };
        cell.font = {
          bold: true,
          size: 10,
          color: {
            argb: bgColor === 'FFFACC15' ? 'FF000000' : 'FFFFFFFF',
          },
        };
        cell.border = {
          top: { style: 'thin' },
          bottom: { style: 'thin' },
          left: { style: 'thin' },
          right: { style: 'thin' },
        };
      }
    });
  });

  // Log header row styling process
  const header = worksheet.getRow(1);
  console.log('Header row before styling:', header.values);
  header.eachCell(cell => {
    console.log('Styling header cell:', cell.value);
    cell.font = { bold: true };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFD1D5DB' },
    };
    cell.border = {
      top: { style: 'medium' },
      bottom: { style: 'medium' },
      left: { style: 'medium' },
      right: { style: 'medium' },
    };
  });
  console.log('Header row after styling:', header.values);

  // Log column width adjustment
  worksheet.columns.forEach((col, idx) => {
    const lengths = col.values?.map(v => String(v || '').length) ?? [];
    const maxLength = Math.max(...lengths, 10);
    col.width = maxLength;
    console.log(`Column ${idx + 1} width set to:`, maxLength);
  });

  // Write buffer and save file
  try {
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, `${filename}.xlsx`);
    console.log('Excel file saved:', filename);
  } catch (error) {
    console.error('Error writing Excel file:', error);
  }
};

