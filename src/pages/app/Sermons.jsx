import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Search } from 'lucide-react';
import EmptyState from '../../components/UI/EmptyState';
import { sermonsAPI } from '../../services/api';
import { format } from 'date-fns';

const G = '#c9a84c';
const T = '#f0ece0';
const M = '#6b6b6b';
const B = '#2a2a2a';

const Sermons = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ categoryId: '', search: '' });

  useEffect(() => { sermonsAPI.getCategories().then(r => setCategories(r.data.data || [])); }, []);

  useEffect(() => {
    setLoading(true);
    const params = { limit: 20 };
    if (filters.categoryId) params.categoryId = filters.categoryId;
    if (filters.search) params.search = filters.search;
    sermonsAPI.getAll(params).then(r => setItems(r.data.data || [])).finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="animate-fade-in" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6" style={{ background: '#111111', borderBottom: `1px solid ${B}` }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)` }}>
            <Play size={20} style={{ color: G }} />
          </div>
          <div>
            <h1 className="font-bold text-lg" style={{ color: T }}>Cultos & Mensagens</h1>
            <p className="text-xs" style={{ color: M }}>Continue sendo ministrado onde estiver</p>
          </div>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: M }} />
          <input value={filters.search} onChange={e => setFilters(p => ({ ...p, search: e.target.value }))}
            placeholder="Buscar por título ou pregador..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm focus:outline-none transition-all"
            style={{ background: '#1a1a1a', border: `1px solid ${B}`, color: T }}
            onFocus={e => { e.target.style.borderColor = G; }}
            onBlur={e => { e.target.style.borderColor = B; }}
          />
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-3 -mx-1 px-1">
          {[{ id: '', name: 'Todos' }, ...categories].map(c => {
            const active = filters.categoryId === c.id;
            return (
              <button key={c.id} onClick={() => setFilters(p => ({ ...p, categoryId: c.id }))}
                className="shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all"
                style={active
                  ? { background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)', color: '#0a0a0a' }
                  : { background: '#1a1a1a', color: M, border: `1px solid ${B}` }
                }>
                {c.name}
              </button>
            );
          })}
        </div>

        <div className="space-y-3 mt-2">
          {loading ? (
            [1,2,3].map(i => <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: '#111111' }} />)
          ) : items.length === 0 ? (
            <EmptyState icon={Play} title="Nenhuma mensagem encontrada" />
          ) : items.map(s => (
            <Link key={s.id} to={`/sermons/${s.id}`}>
              <div className="rounded-2xl overflow-hidden transition-all active:scale-[0.98]"
                style={{ background: '#111111', border: `1px solid ${B}` }}>
                {/* Thumbnail */}
                <div className="h-32 relative flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #111111 0%, #1a1a1a 100%)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(201,168,76,0.15)', border: `1px solid rgba(201,168,76,0.3)` }}>
                    <Play size={20} fill={G} style={{ color: G, marginLeft: 2 }} />
                  </div>
                  {s.isLive && (
                    <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-md animate-pulse-soft"
                      style={{ background: '#ef4444', color: 'white' }}>🔴 AO VIVO</span>
                  )}
                  {s.duration && (
                    <span className="absolute bottom-2 right-2 text-xs px-2 py-0.5 rounded-md"
                      style={{ background: 'rgba(0,0,0,0.7)', color: T }}>{s.duration}</span>
                  )}
                </div>
                <div className="p-4">
                  {s.category && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full mb-2 inline-block"
                      style={{ background: 'rgba(201,168,76,0.12)', color: G }}>
                      {s.category.name}
                    </span>
                  )}
                  <p className="font-semibold text-sm" style={{ color: T }}>{s.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: M }}>
                    {s.preacher} • {format(new Date(s.publishedAt), 'dd/MM/yyyy')}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sermons;
