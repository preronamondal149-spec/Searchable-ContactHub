import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ContactCard from "./components/ContactCard";
import AddContact from "./components/AddContact";
import AdminLogin from "./components/AdminLogin";
import { supabase } from "./lib/supabase";
import AdminDashboard from "./components/AdminDashboard";
import DeleteConfirm from "./components/DeleteConfirm";

import type {
  Category,
  Contact,
  NewContact
} from "./types/Contact";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<Category | "All">("All");

  const [contactList, setContactList] =
    useState<Contact[]>([]);

  const [showAddContact, setShowAddContact] = useState(false);

  const [editingContact, setEditingContact] =
    useState<Contact | null>(null);

    const [deleteContact, setDeleteContact] =
  useState<Contact | null>(null);

const [notification, setNotification] =
  useState("");

  const [showLogin, setShowLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  if (!notification) return;

  const timer = window.setTimeout(() => {
    setNotification("");
  }, 3000);

  return () => window.clearTimeout(timer);
}, [notification]);

  // Load contacts from Supabase
  async function loadContacts() {
    setLoadingContacts(true);

    const { data, error } = await supabase
      .from("contacts")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      const loadedContacts: Contact[] = (data ?? []).map(
        (contact) => ({
          id: contact.id,
          name: contact.name,
          email: contact.email,
          phone: contact.phone ?? "",
          category: contact.category as Category,
          organization: contact.organization ?? "",
          designation: contact.designation ?? "",
          color: contact.color ?? "#dbeafe"
        })
      );

      setContactList(loadedContacts);
      setError("");
    }

    setLoadingContacts(false);
  }

  // Check admin login
  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } =
        await supabase.auth.getUser();

      if (user) {
        const { data, error } = await supabase
          .from("admins")
          .select("user_id")
          .eq("user_id", user.id)
          .maybeSingle();

        setIsAdmin(!error && !!data);
      } else {
        setIsAdmin(false);
      }

      setCheckingAuth(false);
    }

    checkAdmin();
    loadContacts();
  }, []);

  // Add or update a contact
  const handleSaveContact = async (
    contact: NewContact,
    id?: number
  ): Promise<boolean> => {
    if (!isAdmin) return false;

    setError("");

    const result = id !== undefined
      ? await supabase
          .from("contacts")
          .update(contact)
          .eq("id", id)
          .select()
          .single()
      : await supabase
          .from("contacts")
          .insert(contact)
          .select()
          .single();

    if (result.error) {
      setError(result.error.message);
      window.alert("Could not save: " + result.error.message);
      return false;
    }

    await loadContacts();
    setSearchTerm("");
    setSelectedCategory("All");

    setNotification(
  id !== undefined
    ? "Contact updated successfully!"
    : "Contact added successfully!"
);
    return true;
  };

  // Open edit form
  const handleEditContact = (contact: Contact) => {
    if (!isAdmin) return;

    setEditingContact(contact);
    setShowAddContact(true);
  };

  // Delete contact from database
  const handleDeleteContact = (id: number) => {
  if (!isAdmin) return;

  const contact = contactList.find(
    (item) => item.id === id
  );

  if (contact) {
    setDeleteContact(contact);
  }
};

const confirmDelete = async () => {
  if (!isAdmin || !deleteContact) return;

  const { data, error } = await supabase
    .from("contacts")
    .delete()
    .eq("id", deleteContact.id)
    .select("id");

  if (error || !data?.length) {
    window.alert(
      error?.message ?? "Contact could not be deleted."
    );
    return;
  }

  setDeleteContact(null);
  setNotification("Contact deleted successfully!");

  await loadContacts();
};

  // Admin logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      window.alert("Logout failed. Please try again.");
      return;
    }

    setIsAdmin(false);
    setShowLogin(false);
    setShowAddContact(false);
    setEditingContact(null);
  };

  const closeForm = () => {
    setShowAddContact(false);
    setEditingContact(null);
  };

  // Search and filter contacts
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

  if (checkingAuth) {
    return <p>Loading ContactHub...</p>;
  }

  if (showLogin && !isAdmin) {
    return (
      <div className="app">
        <Header />

        <AdminLogin
          onLogin={() => {
            setIsAdmin(true);
            setShowLogin(false);
          }}
          onBack={() => setShowLogin(false)}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <Header />

      <main className="directory-container">
        {isAdmin && (
  <AdminDashboard contacts={contactList} />
)}
        <section className="directory-intro">
          <h2>Contact Directory</h2>

          <p>
            Discover and connect with mentors,
            judges and sponsors.
          </p>

          {isAdmin ? (
            <>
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

              <button
                type="button"
                className="add-contact-btn"
                onClick={handleLogout}
              >
                Admin Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              className="add-contact-btn"
              onClick={() => setShowLogin(true)}
            >
              Admin Login
            </button>
          )}
        </section>

        <SearchBar
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
        />

        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {error && <p>{error}</p>}

        <div className="results-info">
          Showing {filteredContacts.length} of{" "}
          {contactList.length} contacts
        </div>

        {loadingContacts ? (
          <p>Loading contacts...</p>
        ) : filteredContacts.length > 0 ? (
          <div className="contacts-grid">
            {filteredContacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                isAdmin={isAdmin}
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

      {isAdmin && showAddContact && (
        <AddContact
          editingContact={editingContact ?? undefined}
          onAdd={handleSaveContact}
          onClose={closeForm}
        />
      )}
      {isAdmin && deleteContact && (
  <DeleteConfirm
    name={deleteContact.name}
    onConfirm={confirmDelete}
    onCancel={() => setDeleteContact(null)}
  />
)}
{notification && (
  <div className="success-toast" role="status">
    {notification}
  </div>
)}
    </div>
  );
}

export default App;