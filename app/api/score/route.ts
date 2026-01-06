import { NextResponse } from "next/server";
import { calculateATS } from "@/lib/ats";
import { parsePDF } from "@/lib/pdf";

export async function POST(req: Request) {
  const formData = await req.formData();
  const resumeFile = formData.get("resume") as File;
  const jd = formData.get("jd") as string;

  const buffer = Buffer.from(await resumeFile.arrayBuffer());
  const resumeText = await parsePDF(buffer);

  const result = calculateATS(resumeText, jd);

  return NextResponse.json(result);
}
