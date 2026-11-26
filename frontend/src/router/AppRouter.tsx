import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { AuthorsPage } from '../pages/AuthorsPage';
import { BooksPage } from '../pages/BooksPage';
import { LoansPage } from '../pages/LoansPage';
import { StudentsPage } from '../pages/StudentsPage';

export const AppRouter = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/authors" element={<AuthorsPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/loans" element={<LoansPage />} />
        <Route path="*" element={<Navigate to="/books" replace />} />
      </Routes>
    </MainLayout>
  );
};
