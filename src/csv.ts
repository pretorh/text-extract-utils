import { stringify } from 'csv-stringify/sync';

type Cell = string | number | null | undefined;
type CsvInput = string[] | Cell[][] | Record<string, Cell>[];

/** Write extracted lines, tabular rows, or records with a shared header. */
export default function generateCsv(data: CsvInput): string {
  if (data.length === 0) return '';
  if (typeof data[0] === 'string') {
    return stringify(data.map((line) => [line]));
  }
  if (Array.isArray(data[0])) return stringify(data);

  // Include fields that first appear after the first record.
  const columns = Array.from(new Set(data.flatMap((row) => Object.keys(row))));
  return stringify(data, { columns, header: true });
}
