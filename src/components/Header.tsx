import { ContactRound } from "lucide-react";
import "../styles/Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <div className="header-logo">
          <div className="logo-icon">
            <ContactRound size={28} />
          </div>

          <div className="logo-text">
            <h1>ContactHub</h1>
            <p>Searchable Contact Directory</p>
          </div>
        </div>

        <div className="header-badge">
          Home
        </div>

      </div>
    </header>
  );
}

export default Header;