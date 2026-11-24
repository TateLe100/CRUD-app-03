import type { ReadingEntry } from "../types/ReadingEntry.ts";
import "./ReadingEntries.css";
import {Link} from "react-router-dom";

type ReadingEntriesProps = {
    entries: ReadingEntry[];
    onDelete: (entry: ReadingEntry) => void;
};

function ReadingEntries({ entries, onDelete }: ReadingEntriesProps) {
    return entries.length === 0 ? (
        <div className="entries-empty">
            <p className="entries-empty-title">No entries yet</p>
            <p className="entries-empty-text">
                Log the pages you read and a quick summary to start tracking this book.
            </p>
        </div>
    ) : (
        <ol className="entry-list">
            {entries.map((entry, index) => {
                // Entries come back sorted by start page, so the last one is the most recent
                const isLatest = index === entries.length - 1;

                return (
                    <li key={entry.id} className="entry">
                        <div className="entry-header">
                            <span className="entry-pages">
                                Pages {entry.startPage}–{entry.endPage}
                            </span>
                            <time className="entry-date" dateTime={entry.dateRead}>
                                {new Date(entry.dateRead).toLocaleDateString()}
                            </time>

                            <div className="entry-actions">
                                <Link
                                    to={`/book/${entry.bookId}/entry/${entry.id}/edit`}
                                    className="entry-edit-btn"
                                >
                                    Edit
                                </Link>

                                {isLatest && (
                                    <button
                                        type="button"
                                        className="entry-delete-btn"
                                        onClick={() => onDelete(entry)}
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                        <p className="entry-summary">{entry.summary}</p>
                    </li>
                );
            })}
        </ol>
    );
}

export default ReadingEntries;
