import { useState } from "react";
import type { FormEvent } from "react";
import type {
  Contact,
  Category,
  NewContact
} from "../types/Contact";
import "../styles/AddContact.css";

interface AddContactProps {
  onAdd: (contact: NewContact, id?: number) => Promise<boolean>;
  onClose: () => void;
  editingContact?: Contact;
}

function AddContact({
  onAdd,
  onClose,
  editingContact,
}: AddContactProps) {
  const [name, setName] = useState(editingContact?.name ?? "");
  const [email, setEmail] = useState(editingContact?.email ?? "");
  const [phone, setPhone] = useState(editingContact?.phone ?? "");

  const [organization, setOrganization] = useState(
    editingContact?.organization ?? ""
  );

  const [designation, setDesignation] = useState(
    editingContact?.designation ?? ""
  );

  const [category, setCategory] = useState<Category>(
    editingContact?.category ?? "Mentors"
  );

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (saving) return;

    const contact: NewContact = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      designation: designation.trim(),
      category,
      color:
        category === "Mentors"
          ? "#dbeafe"
          : category === "Judges"
            ? "#ede9fe"
            : "#dcfce7",
    };

    setSaving(true);

    try {
      const saved = await onAdd(contact, editingContact?.id);

      if (saved) {
        onClose();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="add-contact-overlay">
      <div className="add-contact-modal">
        <h2>
          {editingContact ? "Edit Contact" : "Add New Contact"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Phone Number</label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <label>Organization</label>
          <input
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
          />

          <label>Designation</label>
          <input
            required
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as Category)
            }
          >
            <option value="Mentors">Mentors</option>
            <option value="Judges">Judges</option>
            <option value="Sponsors">Sponsors</option>
          </select>

          <div className="add-contact-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-contact-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingContact
                  ? "Update Contact"
                  : "Save Contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContact;