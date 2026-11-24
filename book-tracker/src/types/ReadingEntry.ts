export type ReadingEntry = {
    id: number;
    bookId: number;
    startPage: number;
    endPage: number;
    summary: string;
    dateRead: string;
}

export type NewReadingEntry = Omit<ReadingEntry, "id" | "bookId" | "dateRead">;
export type UpdateReadingEntry = Omit<ReadingEntry, "bookId" | "dateRead">;
