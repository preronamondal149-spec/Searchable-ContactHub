import { Trash2 } from "lucide-react";
import "../styles/DeleteConfirm.css";

interface DeleteConfirmProps {
  name: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function DeleteConfirm({
  name,
  onConfirm,
  onCancel,
}: DeleteConfirmProps) {
  return (
    <div className="confirm-overlay">
      <div className="confirm-box">
        <div className="confirm-icon">
          <Trash2 size={28} />
        </div>

        <h2>Delete Contact?</h2>

        <p>
          Are you sure you want to delete{" "}
          <strong>{name}</strong>?
          This action cannot be undone.
        </p>

        <div className="confirm-actions">
          <button
            className="confirm-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="confirm-delete"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirm;