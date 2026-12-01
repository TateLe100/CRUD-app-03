import { useEffect, useState, type CSSProperties } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Book } from "../types/Book";
import {deleteBook, getBook} from "../api/books.ts";
import "./BookDetailsPage.css";
import { accentFor } from "../utils/accent";
import type {ReadingEntry} from "../types/ReadingEntry.ts";
import {deleteReadingEntry, getEntriesForBook} from "../api/readingEntries.ts";
import ReadingEntries from "../components/ReadingEntries.tsx";
import ConfirmDialog from "../components/ConfirmDialog.tsx";


function BookDetailsPage() {
    const { bookId } = useParams();
    const id = Number(bookId);
    const navigate = useNavigate();

    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [entries, setEntries] = useState<ReadingEntry[]>([]);
    const [entriesLoading, setEntriesLoading] = useState<boolean>(true);
    const [entriesError, setEntriesError] = useState<string | null>(null);
    const [bookError, setBookError] = useState<string | null>(null);

    const [entryToDelete, setEntryToDelete] = useState<ReadingEntry | null>(null);
    const [showDeleteBook, setShowDeleteBook] = useState<boolean>(false);

    const [deleting, setDeleting] = useState<boolean>(false);

    useEffect(() => {
        if (Number.isNaN(id)) return;

        const fetchBook = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await getBook(id);
                setBook(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);


    useEffect(() => {
        if (Number.isNaN(id)) return;

        const fetchEntries = async () => {
            setEntriesLoading(true);
            setEntriesError(null);

            try {
                const data = await getEntriesForBook(id);
                setEntries(data);
            } catch (err) {
                setEntriesError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                setEntriesLoading(false);
            }
        };

        fetchEntries();
    }, [id]);

    // Delete button just opens the dialog
    function handleDeleteEntry(entry: ReadingEntry) {
        setEntryToDelete(entry);
    }


    // "Delete entry" in the dialog does the real delete
    async function confirmDeleteEntry() {
        if (!entryToDelete) return;

        try {
            setDeleting(true);
            setEntriesError(null);
            await deleteReadingEntry(id, entryToDelete.id);
            // Remove it from the list without refetching
            setEntries((current) => current.filter((e) => e.id !== entryToDelete.id));
        } catch (err) {
            setEntriesError(err instanceof Error ? err.message : "Something went wrong deleting the entry.");
        } finally {
            setDeleting(false);
            setEntryToDelete(null);
        }
    }

    async function confirmDeleteBook() {

        try {
            setDeleting(true);
            setBookError(null);
            await deleteBook(id);
            navigate("/");
        } catch (err) {
            setBookError(err instanceof Error ? err.message : "Something went wrong deleting this book.");
            setShowDeleteBook(false);
        } finally {
            setDeleting(false);
        }
    }

    if (Number.isNaN(id)) {
        return <StatusMessage title="That isn't a valid book link" message="Go back to your books and pick one from the list." />;
    }

    if (loading) {
        return <div className="detail-page"><p className="status-text">Loading book…</p></div>;
    }

    if (error) {
        return <StatusMessage title="This book didn't load" message={`${error}. Check that the API is running, then refresh.`} />;
    }

    if (!book) {
        return <StatusMessage title="No book with that id" message="It may have been deleted. Go back to your books to find another." />;
    }

    return (
        <div className="detail-page">
            <div className="detail-container">
                <Link to="/" className="back-link">Back to your books</Link>

                <header className="detail-header">
                    <div
                        className="detail-monogram"
                        style={{ backgroundColor: accentFor(book.id) }}
                        aria-hidden="true"
                    >
                        {book.title.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h1 className="detail-title">{book.title}</h1>
                        <p className="detail-author">{book.author}</p>
                    </div>

                    <button
                        type="button"
                        className="entry-delete-btn detail-delete-btn"
                        onClick={() => setShowDeleteBook(true)}
                    >
                        Delete book
                    </button>
                </header>

                {bookError && <p className="status-text">{bookError}</p>}

                <dl className="detail-fields">
                    <div>
                        <dt>Book number</dt>
                        <dd>{book.id}</dd>
                    </div>
                </dl>

                <section className="entries-section">
                    <div className="entries-header">
                        <h2>Reading entries</h2>
                        <Link
                            to={`/book/${book.id}/entry/new`}
                            className="create-entry-btn"
                            style={{ "--accent": accentFor(book.id) } as CSSProperties}
                        >
                            + New entry
                        </Link>
                    </div>

                    {entriesLoading ? (
                        <p className="status-text">Loading entries…</p>
                    ) : entriesError ? (
                        <p className="status-text">{entriesError}</p>
                    ) : (
                        <ReadingEntries entries={entries} onDelete={handleDeleteEntry} />
                    )}
                </section>

                <ConfirmDialog
                    open={entryToDelete !== null}
                    title="Delete this entry?"
                    message={
                        entryToDelete
                            ? `Pages ${entryToDelete.startPage}–${entryToDelete.endPage} and its summary will be removed. This can't be undone.`
                            : ""
                    }
                    confirmLabel="Delete entry"
                    busyLabel="Deleting…"
                    busy={deleting}
                    onConfirm={confirmDeleteEntry}
                    onCancel={() => setEntryToDelete(null)}
                />

                <ConfirmDialog
                    open={showDeleteBook}
                    title="Delete this book?"
                    message={`"${book.title}" and its ${entries.length} reading ${entries.length === 1 ? "entry" : "entries"} will be removed. This can't be undone.`}
                    confirmLabel="Delete book"
                    busyLabel="Deleting…"
                    busy={deleting}
                    onConfirm={confirmDeleteBook}
                    onCancel={() => setShowDeleteBook(false)}
                />

            </div>
        </div>
    );
}
function StatusMessage({ title, message }: { title: string; message: string }) {
    return (
        <div className="detail-page">
            <div className="detail-container">
                <Link to="/" className="back-link">Back to your books</Link>
                <h1 className="status-title">{title}</h1>
                <p className="status-text">{message}</p>
            </div>
        </div>
    );
}
export default BookDetailsPage;