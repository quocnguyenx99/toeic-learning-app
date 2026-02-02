import { google } from "googleapis";

const SCOPES = [
  "https://www.googleapis.com/auth/drive.readonly",
  "https://www.googleapis.com/auth/documents.readonly",
  "https://www.googleapis.com/auth/spreadsheets.readonly",
];

const getAuthClient = () => {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  // Handle private key newlines
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!clientEmail || !privateKey) {
    console.error("❌ Missing Google Credentials in .env.local");
    console.error("Email:", clientEmail ? "Set" : "Missing");
    console.error("Key:", privateKey ? "Set" : "Missing");
    throw new Error("Missing Google Service Account credentials");
  }

  // Debug: Check key format
  if (!privateKey.includes("BEGIN PRIVATE KEY")) {
    console.error("❌ Private Key format seems incorrect (Missing header)");
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey,
    },
    scopes: SCOPES,
  });

  return auth;
};

export const driveClient = google.drive({
  version: "v3",
  auth: getAuthClient(),
});
export const sheetsClient = google.sheets({
  version: "v4",
  auth: getAuthClient(),
});
export const docsClient = google.docs({ version: "v1", auth: getAuthClient() });

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
}

export async function listLessonFolders(): Promise<DriveFile[]> {
  const query =
    "mimeType = 'application/vnd.google-apps.folder' and name contains 'Lesson_' and trashed = false";
  const res = await driveClient.files.list({
    q: query,
    fields: "files(id, name, mimeType)",
    orderBy: "name",
  });
  return (res.data.files as DriveFile[]) || [];
}

export async function getFilesInFolder(folderId: string): Promise<DriveFile[]> {
  const query = `'${folderId}' in parents and trashed = false`;
  const res = await driveClient.files.list({
    q: query,
    fields: "files(id, name, mimeType)",
  });
  return (res.data.files as DriveFile[]) || [];
}

export async function getFileContent(fileId: string) {
  const res = await driveClient.files.get(
    {
      fileId,
      alt: "media",
    },
    { responseType: "arraybuffer" },
  );
  return res.data;
}
