import { configureStore } from '@reduxjs/toolkit';
import { authorsSlice } from './slices/authors.slice';
import { booksSlice } from './slices/books.slice';
import { loansSlice } from './slices/loans.slice';
import { studentsSlice } from './slices/students.slice';
import { uiSlice } from './slices/ui.slice';

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    authors: authorsSlice.reducer,
    books: booksSlice.reducer,
    students: studentsSlice.reducer,
    loans: loansSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
