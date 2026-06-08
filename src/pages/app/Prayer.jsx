import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Star, Users } from 'lucide-react';
import EmptyState from '../../components/UI/EmptyState';
import { prayersAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import toast from 'react-hot-toast';

const G = '#c9a84c';
const T = '#f0ece0';
const M = '#6b6b6b';
const B = '#2a2a2a';

const Prayer = () => {
  const { isLoggedIn } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [praying, setPraying] = useState({});

  const load = () => {
    setLoading(true);
    prayersAPI.getAll({ limit: 20 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleIntercede = async (id) => {
    if (!isLoggedIn) return toast.error('Faça login para orar por alguém');
    try {
      const r = await prayersAPI.intercede(id);
      setPraying(p => ({ ...p, [id]: r.data.data.praying }));
      setItems(prev => prev.map(it => it.id === id
        ? { ...it, _count: { ...it._count, intercessions: (it._count?.intercessions || 0) + (r.data.data.praying ? 1 : -1) } }
        : it));
      toast.success(r.data.message);
    } catch { toast.error('Erro ao registrar'); }
  };

  return (
    <div className="animate-fade-in" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6" style={{ background: '#111111', borderBottom: `1px solid ${B}` }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)` }}>
            <Heart size={20} style={{ color: G }} />
          </div>
          <div>
            <h1 className="font-bold text-lg" style={{ color: T }}>Oração & Apoio</h1>
            <p className="text-xs" style={{ color: M }}>Vamos interceder uns pelos outros</p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 pb-4">
        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link to="/prayer/new">
            <div className="p-4 rounded-2xl text-center transition-all active:scale-95"
              style={{ background: '#111111', border: `1px solid ${B}` }}>
              <Plus size={22} className="mx-auto mb-2" style={{ color: G }} />
              <p className="text-sm font-semibold" style={{ color: T }}>Novo Pedido</p>
              <p className="text-xs mt-0.5" style={{ color: M }}>Compartilhe sua necessidade</p>
            </div>
          </Link>
          <Link to="/prayer/testimonies">
            <div className="p-4 rounded-2xl text-center transition-all active:scale-95"
              style={{ background: '#111111', border: `1px solid ${B}` }}>
              <Star size={22} className="mx-auto mb-2" style={{ color: '#f59e0b' }} />
              <p className="text-sm font-semibold" style={{ color: T }}>Testemunhos</p>
              <p className="text-xs mt-0.5" style={{ color: M }}>Veja o que Deus tem feito</p>
            </div>
          </Link>
        </div>

        <h2 className="section-title">🙏 Pedidos da Comunidade</h2>
        <div className="space-y-3">
          {loading ? (
            [1,2,3].map(i => (
              <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: '#111111' }} />
            ))
          ) : items.length === 0 ? (
            <EmptyState icon={Heart} title="Nenhum pedido ainda" description="Seja o primeiro a compartilhar" />
          ) : items.map(p => (
            <div key={p.id} className="p-4 rounded-2xl" style={{ background: '#111111', border: `1px solid ${B}` }}>
              <div className="flex items-start justify-between mb-1">
                <p className="font-semibold text-sm" style={{ color: T }}>{p.title}</p>
                {p.answeredAt && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ml-2"
                    style={{ background: 'rgba(34,197,94,0.12)', color: '#4ade80' }}>
                    Respondido ✓
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed mb-3 line-clamp-3" style={{ color: M }}>{p.description}</p>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(201,168,76,0.12)', border: `1px solid rgba(201,168,76,0.2)` }}>
                  <span className="text-[10px] font-bold" style={{ color: G }}>{p.authorName?.[0] || '?'}</span>
                </div>
                <p className="text-xs" style={{ color: M }}>
                  {p.authorName} • {formatDistanceToNow(new Date(p.createdAt), { addSuffix: true, locale: ptBR })}
                </p>
              </div>
              <button onClick={() => handleIntercede(p.id)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
                style={praying[p.id]
                  ? { background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)', color: '#0a0a0a' }
                  : { background: 'rgba(201,168,76,0.08)', color: G, border: `1px solid rgba(201,168,76,0.2)` }
                }>
                <Heart size={14} fill={praying[p.id] ? 'currentColor' : 'none'} />
                Estou orando por você
                <span className="flex items-center gap-1 ml-1 text-xs opacity-70">
                  <Users size={12} /> {p._count?.intercessions || 0}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Prayer;
