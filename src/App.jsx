import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  const location = useLocation();
  const isFullViewport = location.pathname === '/' || location.pathname === '/map' || location.pathname === '/assistant';

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F4] text-[#17211E]">
      <Navbar compact={isFullViewport} />
      <div className="flex-1">
        <AppRoutes />
      </div>
    </div>
  );
}
