import { Search } from "lucide-react";
import "../styles/SearchBar.css";

interface SearchBarProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

function SearchBar({ searchTerm, onSearch }: SearchBarProps) {
  return (
    <div className="search-container">
      <Search className="search-icon" size={22} />

      <input
        type="text"
        className="search-input"
        placeholder="Search by name, organization or role..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;