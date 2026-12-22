import { useState } from "react";
import type { FormEvent } from "react";
import type { Contact, Category } from "../types/Contact";
import "../styles/AddContact.css";

interface AddContactProps {
  onAdd: (contact: Contact) => void;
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const contact: Contact = {
      id: editingContact?.id ?? Date.now(),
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

    onAdd(contact);
    onClose();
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
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-contact-btn">
              {editingContact ? "Update Contact" : "Save Contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContact;