import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard, Users, BookOpen, MessageSquare, Heart, Star,
  Calendar, Megaphone, Play, Settings, LogOut, Menu, X,
  ChevronDown, BookMarked, MessageCircle, Shield
} from 'lucide-react';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/members', icon: Users, label: 'Membros' },
  { to: '/admin/daily-verse', icon: BookOpen, label: 'Versículo do Dia' },
  { to: '/admin/pastoral', icon: MessageSquare, label: 'Mensagens Pastorais' },
  { to: '/admin/devotionals', icon: BookMarked, label: 'Devocionais' },
  { to: '/admin/prayers', icon: Heart, label: 'Pedidos de Oração' },
  { to: '/admin/testimonies', icon: Star, label: 'Testemunhos' },
  { to: '/admin/counseling', icon: MessageCircle, label: 'Aconselhamentos' },
  { to: '/admin/events', icon: Calendar, label: 'Eventos' },
  { to: '/admin/announcements', icon: Megaphone, label: 'Avisos' },
  { to: '/admin/sermons', icon: Play, label: 'Cultos e Mensagens' },
  { to: '/admin/users', icon: Shield, label: 'Usuários' },
  { to: '/admin/settings', icon: Settings, label: 'Configurações' },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-qmd-dark text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-auto`}>
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">✝</div>
            <div>
              <p className="font-bold text-white text-sm">QMD App</p>
              <p className="text-white/50 text-xs">Painel Admin</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 text-sm font-medium transition-all ${isActive ? 'bg-primary-600 text-white shadow-sm' : 'text-white/60 hover:bg-white/10 hover:text-white'}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name}</p>
              <p className="text-white/50 text-xs">{user?.role === 'ADMIN' ? 'Administrador' : 'Liderança'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-white/60 hover:text-red-400 hover:bg-white/5 rounded-xl text-sm transition-all">
            <LogOut size={16} /> Sair
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
            <Menu size={20} className="text-gray-600" />
          </button>
          <div className="flex-1">
            <p className="text-sm text-gray-500">Igreja QMD – Painel Administrativo</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">{user?.name}</span>
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.[0]}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
