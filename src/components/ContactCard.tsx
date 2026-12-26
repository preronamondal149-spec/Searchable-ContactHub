import {
  Mail,
  Phone,
  Building2,
  Pencil,
  Trash2,
} from "lucide-react";

import type { Contact } from "../types/Contact";
import "../styles/ContactCard.css";

interface ContactCardProps {
  contact: Contact;
  isAdmin: boolean;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}

function ContactCard({
  contact,
  isAdmin,
  onEdit,
  onDelete,
}: ContactCardProps) {
  return (
    <article className="contact-card">
      <div className="contact-card-header">
        <div
          className="contact-avatar"
          style={{ backgroundColor: contact.color }}
        >
          {contact.name
            .split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </div>

        <div className="contact-heading">
          <h2>{contact.name}</h2>
          <p>{contact.designation}</p>
        </div>
      </div>

      <span className="contact-category">
        {contact.category}
      </span>

      <div className="contact-details">
        <p>
          <Building2 size={18} />
          {contact.organization}
        </p>

        <p>
          <Mail size={18} />
          <a href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </p>

        <p>
          <Phone size={18} />
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
            {contact.phone}
          </a>
        </p>
      </div>

      {isAdmin && (
        <div className="contact-actions">
          <button
            type="button"
            className="edit-contact-btn"
            onClick={() => onEdit(contact)}
          >
            <Pencil size={16} />
            Edit
          </button>

          <button
            type="button"
            className="delete-contact-btn"
            onClick={() => onDelete(contact.id)}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default ContactCard;