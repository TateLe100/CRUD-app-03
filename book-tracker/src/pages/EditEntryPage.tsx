import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from "react-router-dom";
import { getBook } from "../api/books.ts";
import { getReadingEntryById, updateReadingEntry } from "../api/readingEntries.ts";
import type { UpdateReadingEntry } from "../types/ReadingEntry.ts";
import './CreateEntryPage.css'

type FieldErrors = {
    endPage?: string;
    summary?: string;
};

function EditEntryPage() {
    const { bookId, entryId } = useParams();
    const bookID = Number(bookId);
    const entryID = Number(entryId);
    const navigate = useNavigate();

    const [summary, setSummary] = useState<string>("");
    const [startPage, setStartPage] = useState<number>(0);
    const [endPage, setEndPage] = useState<number>(0);
    const [isLatest, setIsLatest] = useState<boolean>(true);

    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (Number.isNaN(bookID) || Number.isNaN(entryID)) return;

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            try {
                const [book, entry] = await Promise.all([
                    getBook(bookID),
                    getReadingEntryById(bookID, entryID),
                ]);

                setIsLatest(entry.endPage === book.currentPage);
                setSummary(entry.summary);
                setStartPage(entry.startPage);
                setEndPage(entry.endPage);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [bookID, entryID]);

    function validate(): FieldErrors {
        const errors: FieldErrors = {};

        if (endPage <= startPage) errors.endPage = "End page must be after the start page.";
        if (summary.trim() === "") errors.summary = "Summary is required.";

        return errors;
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const errors = validate();
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        const updatedEntry: UpdateReadingEntry = {
            id: entryID,
            startPage,
            endPage,
            summary,
        };

        try {
            setSubmitting(true);
            setError(null);
            await updateReadingEntry(bookID, updatedEntry);
            navigate(`/book/${bookID}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong updating the entry.");
        } finally {
            setSubmitting(false);
        }
    }

    if (Number.isNaN(bookID) || Number.isNaN(entryID)) {
        return (
            <div className="entry-page">
                <h1>That isn't a valid entry link</h1>
                <Link to="/">Back to your books</Link>
            </div>
        );
    }

    if (loading) {
        return <div className="entry-page"><p className="status-text">Loading entry…</p></div>;
    }

    return (
        <div className="entry-page">
            <h1>Edit Reading Entry</h1>

            <form className="entry-form" onSubmit={handleSubmit}>
                <div className="page-range">
                    <div className="field">
                        <label htmlFor="startPage">Start Page</label>
                        <input
                            id="startPage"
                            type="number"
                            value={startPage}
                            readOnly
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="endPage">End Page</label>
                        <input
                            id="endPage"
                            type="number"
                            min={0}
                            value={endPage}
                            readOnly={!isLatest}
                            onChange={(e) => setEndPage(Number(e.target.value))}
                        />
                        {fieldErrors.endPage && <span className="field-error">{fieldErrors.endPage}</span>}
                    </div>
                </div>

                <div className="field">
                    <label htmlFor="summary">Summary</label>
                    <textarea
                        id="summary"
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="What happened in these pages?"
                    />
                    {fieldErrors.summary && <span className="field-error">{fieldErrors.summary}</span>}
                </div>

                {error && <p className="form-error">{error}</p>}

                <div className="form-actions">
                    <Link to={`/book/${bookID}`}>Cancel</Link>
                    <button type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default EditEntryPage