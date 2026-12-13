import { Routes, Route } from 'react-router';

import Login from './pages/Login';
import Register from './pages/Register';
import AdminProducts from './pages/AdminProducts';

export default function App() {
  return (
    // different pages (path = page url / element = what it shows)
    <Routes>
      <Route path = "/login" element={<Login />} />
      <Route path = "/register" element={<Register />} />
      <Route path = "/adminproducts" element={<AdminProducts />} />
    </Routes>
  );
}