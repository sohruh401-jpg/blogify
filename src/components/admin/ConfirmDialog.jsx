import { useEffect } from "react";

function ConfirmDialog({ title, text, confirmLabel = "Confirm", onConfirm, onCancel, busy = false }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(e) => e.stopPropagation()}>
        <h3 id="dialog-title">{title}</h3>
        <p>{text}</p>
        <div className="dialog-actions">
          <button className="a-btn a-btn-outline" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button className="a-btn a-btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? "Deleting…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
