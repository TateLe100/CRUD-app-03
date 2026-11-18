import React, { useState } from 'react'
import { useNavigate, useParams } from "react-router-dom";
import type { NewReadingEntry } from "../types/ReadingEntry.ts";
import { createReadingEntry } from "../api/readingEntries.ts";
import './CreateEntryPage.css'

function CreateEntryPage() {
    const { bookId } = useParams();
    const id = Number(bookId);
    const navigate = useNavigate();

    const [summary, setSummary] = useState<string>("");
    const [startPage, setStartPage] = useState<number>(0);
    const [endPage, setEndPage] = useState<number>(0);

    type FieldErrors = {
        startPage?: string;
        endPage?: string;
        summary?: string;
    };
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    function validate(): FieldErrors {
        const errors: FieldErrors = {};

        // Pages must be at least 1, so 0 (the default / an empty input) counts as "not filled in"
        if (startPage < 1) errors.startPage = "Start page is required.";
        if (endPage < 1) errors.endPage = "End page is required.";
        else if (endPage <= startPage) errors.endPage = "End page must be after the start page.";

        if (summary.trim() === "") errors.summary = "Summary is required.";

        return errors;
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const errors = validate();
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return; // stop if anything is wrong

        if (endPage < startPage) {
            setError("End page can't be before start page.");
            return;
        }

        if (endPage <= startPage) return "End page must be after the start page.";

        const newEntry: NewReadingEntry = {
            startPage,
            endPage,
            summary,
        };

        try {
            setSubmitting(true);
            setError(null);
            await createReadingEntry(id, newEntry);
            navigate(`/book/${id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong saving the entry.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="entry-page">
            <h1>New Reading Entry</h1>

            <form className="entry-form" onSubmit={handleSubmit}>
                <div className="page-range">
                    <div className="field">
                        <label htmlFor="startPage">Start Page</label>
                        <input
                            id="startPage"
                            type="number"
                            min={0}
                            value={startPage}
                            onChange={(e) => setStartPage(Number(e.target.value))}
                        />
                        {fieldErrors.startPage && <span className="field-error">{fieldErrors.startPage}</span>}
                    </div>

                    <div className="field">
                        <label htmlFor="endPage">End Page</label>
                        <input
                            id="endPage"
                            type="number"
                            min={0}
                            value={endPage}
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
                    <button type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : "Save Entry"}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateEntryPage