import { NextResponse } from "next/server";
import {
  listLessonFolders,
  getFilesInFolder,
  DriveFile,
} from "@/lib/googleDrive";

export async function GET() {
  try {
    const folders = await listLessonFolders();
    const lessons = [];

    for (const folder of folders) {
      const files = await getFilesInFolder(folder.id);
      lessons.push({
        id: folder.id,
        name: folder.name,
        files: files.map((f: DriveFile) => ({
          id: f.id,
          name: f.name,
          mimeType: f.mimeType,
        })),
        // Extract lesson number if possible
        number: parseInt(folder.name.match(/\d+/)?.[0] || "0", 10),
      });
    }

    // Sort by lesson number
    lessons.sort((a, b) => a.number - b.number);

    return NextResponse.json({ lessons });
  } catch (error) {
    console.error("Drive Sync Error:", error);
    return NextResponse.json(
      { error: "Failed to sync with Google Drive" },
      { status: 500 },
    );
  }
}
