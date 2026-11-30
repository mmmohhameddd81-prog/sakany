import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import AccountLayout from './components/layout/AccountLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Home from './pages/Home';
import Explore from './pages/Explore';
import PropertyDetails from './pages/PropertyDetails';
import Favorites from './pages/Favorites';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import AccountHome from './pages/account/AccountHome';
import Profile from './pages/account/Profile';
import Requests from './pages/account/Requests';
import AccountFavorites from './pages/account/AccountFavorites';
import Settings from './pages/account/Settings';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="properties/:id" element={<PropertyDetails />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="account" element={<AccountLayout />}>
          <Route index element={<AccountHome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="requests" element={<Requests />} />
          <Route path="favorites" element={<AccountFavorites />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}
