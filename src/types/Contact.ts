export type Category = "Mentors" | "Judges" | "Sponsors";

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  category: Category;
  organization: string;
  designation: string;
  color: string;
}
