import { useEffect, useRef } from "react";
import "./ConfirmDialog.css";

type ConfirmDialogProps = {
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    busyLabel?: string;
    busy?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

// Uses the browser's built-in <dialog>, which handles focus, Esc to close,
// and the dimmed backdrop for us.
function ConfirmDialog({
    open,
    title,
    message,
    confirmLabel,
    busyLabel,
    busy = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Open/close the real <dialog> when the `open` prop changes
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            className="confirm-dialog"
            // Esc key
            onCancel={(e) => {
                e.preventDefault();
                if (!busy) onCancel();
            }}
            // Clicking the dimmed backdrop (outside the box) closes it
            onClick={(e) => {
                if (e.target === dialogRef.current && !busy) onCancel();
            }}
        >
            <div className="confirm-body">
                <h2 className="confirm-title">{title}</h2>
                <p className="confirm-message">{message}</p>

                <div className="confirm-actions">
                    <button type="button" className="confirm-cancel" onClick={onCancel} disabled={busy}>
                        Cancel
                    </button>
                    <button type="button" className="confirm-danger" onClick={onConfirm} disabled={busy}>
                        {busy && busyLabel ? busyLabel : confirmLabel}
                    </button>
                </div>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;
