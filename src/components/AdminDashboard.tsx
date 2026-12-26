import {
  Users,
  GraduationCap,
  Gavel,
  Handshake,
} from "lucide-react";

import type { Contact } from "../types/Contact";
import "../styles/AdminDashboard.css";

interface AdminDashboardProps {
  contacts: Contact[];
}

function AdminDashboard({ contacts }: AdminDashboardProps) {
  const mentors = contacts.filter(
    (contact) => contact.category === "Mentors"
  ).length;

  const judges = contacts.filter(
    (contact) => contact.category === "Judges"
  ).length;

  const sponsors = contacts.filter(
    (contact) => contact.category === "Sponsors"
  ).length;

  return (
    <section className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <p>Contact management overview</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <Users size={28} />
          <h3>{contacts.length}</h3>
          <span>Total Contacts</span>
        </div>

        <div className="dashboard-card">
          <GraduationCap size={28} />
          <h3>{mentors}</h3>
          <span>Mentors</span>
        </div>

        <div className="dashboard-card">
          <Gavel size={28} />
          <h3>{judges}</h3>
          <span>Judges</span>
        </div>

        <div className="dashboard-card">
          <Handshake size={28} />
          <h3>{sponsors}</h3>
          <span>Sponsors</span>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;