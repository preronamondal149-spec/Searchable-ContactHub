import { Users, GraduationCap, Gavel, Handshake } from "lucide-react";
import type { Category } from "../types/Contact";
import "../styles/CategoryFilter.css";

interface CategoryFilterProps {
  selectedCategory: Category | "All";
  onCategoryChange: (category: Category | "All") => void;
}

const categories = [
  { name: "All", icon: Users },
  { name: "Mentors", icon: GraduationCap },
  { name: "Judges", icon: Gavel },
  { name: "Sponsors", icon: Handshake }
] as const;

function CategoryFilter({
  selectedCategory,
  onCategoryChange
}: CategoryFilterProps) {
  return (
    <div className="category-filter">
      {categories.map(({ name, icon: Icon }) => (
        <button
          key={name}
          type="button"
          className={`category-button ${
            selectedCategory === name ? "active" : ""
          }`}
          aria-pressed={selectedCategory === name}
          onClick={() => onCategoryChange(name)}
        >
          <Icon size={18} />
          {name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;