import { Bell, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const AppHeader = ({ title, showSearch = false, showNotification = true, backButton = null }) => {
  const { user } = useAuth();
  return (
    <div className="px-4 pt-12 pb-5" style={{ background: '#111111', borderBottom: '1px solid #2a2a2a' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {backButton || (
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)', color: '#0a0a0a' }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-xs tracking-wider uppercase" style={{ color: '#4a4a4a' }}>Igreja QMD</p>
            <h1 className="font-semibold text-base" style={{ color: '#f0ece0' }}>{title}</h1>
          </div>
        </div>
        <div className="flex gap-2">
          {showSearch && (
            <button className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{ background: '#1a1a1a', color: '#6b6b6b', border: '1px solid #2a2a2a' }}>
              <Search size={16} />
            </button>
          )}
          {showNotification && (
            <button className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{ background: '#1a1a1a', color: '#6b6b6b', border: '1px solid #2a2a2a' }}>
              <Bell size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppHeader;
