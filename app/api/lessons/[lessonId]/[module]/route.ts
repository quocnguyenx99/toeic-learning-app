import { NextResponse } from "next/server";
import { getFilesInFolder, getFileContent, DriveFile } from "@/lib/googleDrive";
import { parseExcel, parseGoogleDoc } from "@/lib/parsers";

// Map module names to expected file content
const MODULE_FILES = {
  vocabulary: { pattern: "vocabulary.xlsx", type: "excel" },
  collocations: { pattern: "collocations.xlsx", type: "excel" },
  part56: { pattern: "mcq_part56.xlsx", type: "excel" },
  "quick-quiz": { pattern: "quiz_6_minutes.xlsx", type: "excel" },
  reading: { pattern: "voca.docs", type: "docs" },
};

export async function GET(req: Request, { params }: { params: Promise<any> }) {
  try {
    const { lessonId, module } = await params;
    const config = MODULE_FILES[module as keyof typeof MODULE_FILES];

    if (!config) {
      return NextResponse.json({ error: "Invalid module" }, { status: 400 });
    }

    // 1. Get all files in lesson folder
    const files = await getFilesInFolder(lessonId);

    // 2. Find the specific file
    const file = files.find(
      (f: DriveFile) => f.name.toLowerCase() === config.pattern.toLowerCase(),
    );
    // Using simple exact match or case-insensitive match.
    // Ideally should handle fuzzy matching if needed, but strictly following PRD structure.

    if (!file) {
      return NextResponse.json(
        { error: `File ${config.pattern} not found` },
        { status: 404 },
      );
    }

    // 3. Download and Parse
    let data;
    if (config.type === "excel") {
      const buffer = (await getFileContent(file.id)) as ArrayBuffer; // cast to buffer
      data = parseExcel(buffer);
    } else if (config.type === "docs") {
      // For docs, we need the ID to use the Docs API
      data = await parseGoogleDoc(file.id);
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error fetching module:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
