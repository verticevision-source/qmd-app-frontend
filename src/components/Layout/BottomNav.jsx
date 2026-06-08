import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Heart, Calendar, Play, User } from 'lucide-react';

const navItems = [
  { to: '/', icon: Home, label: 'Início', exact: true },
  { to: '/bible', icon: BookOpen, label: 'Bíblia' },
  { to: '/prayer', icon: Heart, label: 'Oração' },
  { to: '/church', icon: Calendar, label: 'Igreja' },
  { to: '/sermons', icon: Play, label: 'Cultos' },
  { to: '/profile', icon: User, label: 'Perfil' },
];

const BottomNav = () => (
  <nav className="fixed bottom-0 left-0 right-0 px-2 py-2 z-40 safe-bottom"
    style={{ background: '#111111', borderTop: '1px solid #2a2a2a' }}>
    <div className="flex items-center justify-around max-w-md mx-auto">
      {navItems.map(({ to, icon: Icon, label, exact }) => (
        <NavLink key={to} to={to} end={exact}>
          {({ isActive }) => (
            <div className="bottom-nav-item" style={{ color: isActive ? '#c9a84c' : '#4a4a4a' }}>
              <div className="p-1.5 rounded-xl transition-colors"
                style={{ background: isActive ? 'rgba(201,168,76,0.08)' : 'transparent' }}>
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.6} />
              </div>
              <span className="text-[10px] font-medium">{label}</span>
            </div>
          )}
        </NavLink>
      ))}
    </div>
  </nav>
);

export default BottomNav;
