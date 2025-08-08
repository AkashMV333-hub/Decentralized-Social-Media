import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import FeedPage from './pages/FeedPage';
import UploadPage from './pages/UploadPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const isLoggedIn = localStorage.getItem('loggedIn');

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/feed"
        element={isLoggedIn ? <FeedPage /> : <Navigate to="/" />}
      />
      <Route
        path="/upload"
        element={isLoggedIn ? <UploadPage /> : <Navigate to="/" />}
      />
      <Route
        path="/profile"
        element={isLoggedIn ? <ProfilePage /> : <Navigate to="/" />}
      />
    </Routes>
  );
}
