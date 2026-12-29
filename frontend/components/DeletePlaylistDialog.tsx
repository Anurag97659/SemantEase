"use client";

import { useEffect, useId, useRef } from "react";

interface DeletePlaylistDialogProps {
  name: string;
  deleting: boolean;
  error: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeletePlaylistDialog({
  name,
  deleting,
  error,
  onCancel,
  onConfirm,
}: DeletePlaylistDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        if (!deleting) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-border bg-card p-6 text-slate-900 shadow-xl backdrop:bg-black/50 dark:text-slate-100"
    >
      <h2 id={titleId} className="text-xl font-black">Delete playlist?</h2>
      <p id={descriptionId} className="mt-3 break-words text-sm text-slate-600 dark:text-slate-400">
        “{name}” will be permanently deleted. Its words will remain in the vocabulary library.
      </p>
      {error && <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          autoFocus
          disabled={deleting}
          onClick={onCancel}
          className="rounded-xl px-4 py-2.5 text-sm font-bold hover:bg-card-hover disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={deleting}
          onClick={onConfirm}
          className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-500 disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete playlist"}
        </button>
      </div>
    </dialog>
  );
}
