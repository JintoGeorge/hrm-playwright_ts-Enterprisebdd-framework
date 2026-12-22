import * as fs from 'fs';
import * as path from 'path';
import * as EXCEL from 'xlsx';

export class ExcelHelper {
  private readonly filePath: string;

  constructor(relativeExcelPath: string = 'src/test-data/qa/ExcelData.xlsx') {
    this.filePath = path.resolve(process.cwd(), relativeExcelPath);
  }

  /**
   * Reads all data rows from the specified Excel worksheet tab (e.g., "Login", "MemberCreate").
   * Uses row 1 as column headers and returns each row mapped to type T (interfaces or types).
   */
  public getSheetData<T extends object>(sheetName: string): T[] {
    if (!fs.existsSync(this.filePath)) {
      throw new Error(`Excel test data file not found at: ${this.filePath}`);
    }

    const workbook = EXCEL.readFile(this.filePath);

    const matchedSheetName = workbook.SheetNames.find(
      (name) => name.trim().toLowerCase() === sheetName.trim().toLowerCase()
    );

    if (!matchedSheetName) {
      const availableSheets = workbook.SheetNames.join(', ');
      throw new Error(
        `Worksheet tab "${sheetName}" not found in ${this.filePath}. Available tabs: [${availableSheets}]`
      );
    }

    const worksheet = workbook.Sheets[matchedSheetName];
    const rawRows = EXCEL.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
      defval: '',
      raw: false,
    });

    const records: T[] = [];

    for (const row of rawRows) {
      const normalizedRow: Record<string, string> = {};
      let hasAnyValue = false;

      for (const [key, value] of Object.entries(row)) {
        const cleanKey = key.trim();
        if (!cleanKey) {
          continue;
        }
        const cleanValue = value === null || value === undefined ? '' : String(value).trim();
        normalizedRow[cleanKey] = cleanValue;
        if (cleanValue !== '') {
          hasAnyValue = true;
        }
      }

      if (hasAnyValue) {
        records.push(normalizedRow as unknown as T);
      }
    }

    return records;
  }
}