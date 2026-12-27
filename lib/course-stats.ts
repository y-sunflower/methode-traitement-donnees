import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Papa from "papaparse";

async function rows<T>(file: string) {
  const csv = await readFile(join(process.cwd(), "public", "donnees", file), "utf8");
  return Papa.parse<T>(csv, { header: true, skipEmptyLines: true }).data;
}

export async function cooperationTrend() {
  const data = (await rows<Record<string, string>>("cooperation.csv")).filter((row) => row.role === "Contribution");
  return [1, 2, 3, 4].map((turn) => {
    const values = data.map((row) => row[`tour_${turn}`]).filter(Boolean).map(Number);
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  });
}

export async function contactComparison() {
  const data = (await rows<{ condition: string; item: string; reponse: string }>("contact.csv")).filter((row) => row.item === "1");
  return ["Contrôle", "Contact imaginé"].map((label) => {
    const responses = data.filter((row) => row.condition === label);
    return { label, part: responses.filter((row) => Number(row.reponse) >= 6).length / responses.length, n: responses.length };
  });
}
