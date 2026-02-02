import * as xlsx from "xlsx";
import { docsClient } from "./googleDrive";

// Types for different sheet structures
export interface VocabItem {
  Word: string;
  Meaning: string;
  Example?: string;
  Type?: string; // n, v, adj...
}

export interface CollocationItem {
  Collocation: string;
  Meaning: string;
  Example?: string;
}

export interface MCQPart56Item {
  Question: string;
  A: string;
  B: string;
  C: string;
  D: string;
  Correct: string; // A, B, C, D
  Explain?: string; // Pre-filled explanation if any
}

export interface QuickQuizItem {
  Question: string;
  Options: string[]; // Separated by comma or newline if in one cell, or distinct cols
  Answer: string;
}

export function parseExcel<T>(buffer: ArrayBuffer): T[] {
  const workbook = xlsx.read(buffer, { type: "array" });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json<T>(worksheet);
}

export async function parseGoogleDoc(fileId: string): Promise<string[]> {
  const doc = await docsClient.documents.get({ documentId: fileId });
  const content = doc.data.body?.content;
  const paragraphs: string[] = [];

  if (content) {
    content.forEach((element) => {
      if (element.paragraph) {
        element.paragraph.elements?.forEach((textRun) => {
          if (textRun.textRun?.content) {
            const text = textRun.textRun.content.trim();
            if (text) paragraphs.push(text);
          }
        });
      }
    });
  }
  return paragraphs;
}
