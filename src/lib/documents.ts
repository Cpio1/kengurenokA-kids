/**
 * ДОКУМЕНТЫ. Чтобы добавить документ:
 *  — PDF: положите файл в public/documents и укажите file: "/documents/имя.pdf"
 *  — внешняя ссылка (Google Drive, egov и т.д.): укажите url: "https://…"
 * Пока списки пустые, на сайте честно показано, что материалы ещё не размещены.
 */
export type DocumentItem = { title: { kk: string; ru: string } } & ({ file: string } | { url: string });
export type DocumentCategory = "founding" | "permits" | "rules" | "other";

export const DOCUMENTS: Record<DocumentCategory, DocumentItem[]> = {
  founding: [],
  permits: [],
  rules: [],
  other: [],
};
