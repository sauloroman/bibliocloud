export interface BookLocation {
  aisle: string;
  shelf: string;
}

export interface Book {
  id: string;
  title: string;
  code: string;
  authorIds: string[];
  categories: string[];
  publishedYear: number;
  totalCopies: number;
  availableCopies: number;
  location: BookLocation;
  createdAt: string;
}
