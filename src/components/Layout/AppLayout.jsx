import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

const AppLayout = () => (
  <div className="min-h-screen flex flex-col" style={{ background: '#0a0a0a' }}>
    <main className="flex-1 page-container">
      <Outlet />
    </main>
    <BottomNav />
  </div>
);

export default AppLayout;
