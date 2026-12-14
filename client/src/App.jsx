import { Routes, Route } from 'react-router';

import Catalog from './pages/Catalog';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminProducts from './pages/AdminProducts';

export default function App() {
  return (
    // different pages (path = page url / element = what it shows)
    <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/adminproducts" element={<AdminProducts />} />
      </Routes>
  );
}