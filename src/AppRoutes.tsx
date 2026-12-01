import { Routes, Route, Link } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Dogs } from './pages/Dogs';
import { DogDetails } from './pages/DogDetails';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="Dogs" element={<Dogs />} />
        <Route path="/" element={<Home />} />
        <Route path="*" element={<main><h1>Nie znaleziono takiej strony.</h1><Link to='/dogs'>wróć na stronę główną</Link></main>} />
        <Route path="dogs/:id" element={<DogDetails />} />
      </Route>
    </Routes>
  );
};
