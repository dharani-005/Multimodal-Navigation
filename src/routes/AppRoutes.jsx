import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../auth/ProtectedRoute';
import Home from '../pages/Home';
import SearchResults from '../pages/SearchResults';
import PlaceDetails from '../pages/PlaceDetails';
import MapPage from '../pages/MapPage';
import Assistant from '../pages/Assistant';
import TripPlanner from '../pages/TripPlanner';
import MyTrips from '../pages/MyTrips';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Profile from '../pages/Profile';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/places/:placeId" element={<PlaceDetails />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/assistant" element={<Assistant />} />
      <Route path="/planner" element={<TripPlanner />} />
      <Route
        path="/trips"
        element={
          <ProtectedRoute>
            <MyTrips />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
