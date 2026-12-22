import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ContactCard from "./components/ContactCard";
import AddContact from "./components/AddContact";
import { contacts } from "./data/contacts";
import type { Category, Contact } from "./types/Contact";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<Category | "All">("All");

  const [contactList, setContactList] =
    useState<Contact[]>(contacts);

  const [showAddContact, setShowAddContact] = useState(false);

  const [editingContact, setEditingContact] =
    useState<Contact | null>(null);

  const handleAddContact = (newContact: Contact) => {
    setContactList((previous) => [...previous, newContact]);
    setSearchTerm("");
    setSelectedCategory("All");
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setShowAddContact(true);
  };

  const handleUpdateContact = (updatedContact: Contact) => {
    setContactList((previous) =>
      previous.map((contact) =>
        contact.id === updatedContact.id
          ? updatedContact
          : contact
      )
    );
  };

  const handleDeleteContact = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (confirmed) {
      setContactList((previous) =>
        previous.filter((contact) => contact.id !== id)
      );
    }
  };

  const closeForm = () => {
    setShowAddContact(false);
    setEditingContact(null);
  };

  const filteredContacts = contactList.filter((contact) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      contact.name.toLowerCase().includes(search) ||
      contact.organization.toLowerCase().includes(search) ||
      contact.designation.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      contact.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <Header />

      <main className="directory-container">
        <section className="directory-intro">
          <h2>Contact Directory</h2>

          <p>
            Discover and connect with mentors, judges and sponsors.
          </p>

          <button
            type="button"
            className="add-contact-btn"
            onClick={() => {
              setEditingContact(null);
              setShowAddContact(true);
            }}
          >
            + Add Contact
          </button>
        </section>

        <SearchBar
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
        />

        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="results-info">
          Showing {filteredContacts.length} of{" "}
          {contactList.length} contacts
        </div>

        {filteredContacts.length > 0 ? (
          <div className="contacts-grid">
            {filteredContacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onEdit={handleEditContact}
                onDelete={handleDeleteContact}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No contacts found</h3>
            <p>Try a different search or category.</p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {showAddContact && (
        <AddContact
          editingContact={editingContact ?? undefined}
          onAdd={
            editingContact
              ? handleUpdateContact
              : handleAddContact
          }
          onClose={closeForm}
        />
      )}
    </div>
  );
}

export default App;