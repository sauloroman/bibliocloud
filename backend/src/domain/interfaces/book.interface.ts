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
    createdAt: Date;
}

export interface BookLocation {
    aisle: string;
    shelf: string;
}

export interface CreateBookProps {
    id?: string | undefined;
    title: string;
    code: string;
    authorIds: string[];
    categories: string[];
    publishedYear: number;
    totalCopies: number;
    availableCopies?: number | undefined;
    location: BookLocation;
    createdAt?: Date | undefined;
}

// 
export interface BookFilterOptions {
    title?: string | undefined;
    category?: string | undefined;
    authorId?: string | undefined;
    onlyAvailable?: boolean | undefined;
}