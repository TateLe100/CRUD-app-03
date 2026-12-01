import type { Book } from "../types/Book";

const BASE_URL = `${import.meta.env.VITE_API_URL}/api/books`;

export async function getBooks(): Promise<Book[]> {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
        throw new Error(`Failed to load books (status ${response.status})`);
    }

    return response.json();
}

export async function getBook(id: number): Promise<Book> {
    const response = await fetch(`${BASE_URL}/${id}`);

    if (!response.ok) {
        throw new Error(`Failed to load book (status ${response.status})`);
    }

    return response.json();
}

export async function deleteBook(bookId: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/${bookId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `Failed to delete book (status ${response.status})`);
    }
}