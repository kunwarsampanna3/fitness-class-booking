import { useLayoutEffect, useRef, useState } from "react";
import { getErrorMessage } from "../utils/errors";
import Button from "./Button";

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}

export default function ConfirmDialog({
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  async function handleConfirm() {
    setIsPending(true);
    setError("");
    try {
      await onConfirm();
      onClose();
    } catch (caught) {
      setError(getErrorMessage(caught));
      setIsPending(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dialog-title"
      aria-describedby="dialog-message"
      onCancel={(event) => {
        event.preventDefault();
        if (!isPending) onClose();
      }}
    >
      <h2 id="dialog-title" className="h4">
        {title}
      </h2>
      <p id="dialog-message">{message}</p>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <div className="d-flex gap-2">
        <Button variant="outline-secondary" onClick={onClose} disabled={isPending}>
          {cancelLabel}
        </Button>
        <Button
          variant="outline-danger"
          onClick={() => void handleConfirm()}
          disabled={isPending}
        >
          {isPending ? "Please wait…" : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
