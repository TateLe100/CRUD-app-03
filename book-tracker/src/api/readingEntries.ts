import type {NewReadingEntry, ReadingEntry} from "../types/ReadingEntry";

const BASE_URL = `${import.meta.env.VITE_API_URL}/api/books`;

export async function getEntriesForBook(id: number): Promise<ReadingEntry[]> {

    const response = await fetch(`${BASE_URL}/${id}/entries`);

    if (!response.ok) {
        throw new Error(`Failed to load entries for book id: ${id} (status ${response.status})`);
    }

    return response.json();
}

export async function createReadingEntry(bookId: number, readingEntry: NewReadingEntry): Promise<ReadingEntry> {
    const response = await fetch(`${BASE_URL}/${bookId}/entries`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(readingEntry)
        }
    );

    if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `Failed to create entry (status ${response.status})`);
    }

    return response.json();
}