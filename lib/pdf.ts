import pdf from "pdf-parse";

export async function parsePDF(buffer: Buffer) {
  const data = await pdf(buffer);
  return data.text;
}
