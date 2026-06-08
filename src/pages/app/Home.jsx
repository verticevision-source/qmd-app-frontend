import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Calendar, BookOpen, ChevronRight, Bell, Play, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { versesAPI, pastoralAPI, eventsAPI, announcementsAPI } from '../../services/api';
import Card from '../../components/UI/Card';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const GOLD = '#c9a84c';
const GOLD_DIM = 'rgba(201,168,76,0.12)';
const TEXT = '#f0ece0';
const MUTED = '#6b6b6b';
const BORDER = '#2a2a2a';

const QuickLink = ({ to, icon: Icon, label, iconColor }) => (
  <Link to={to} className="flex flex-col items-center gap-2 p-3 rounded-2xl transition-all active:scale-95"
    style={{ background: '#1a1a1a', border: `1px solid ${BORDER}` }}>
    <Icon size={22} color={iconColor} />
    <span className="text-xs font-medium" style={{ color: TEXT }}>{label}</span>
  </Link>
);

const Home = () => {
  const { user } = useAuth();
  const [verse, setVerse] = useState(null);
  const [pastoral, setPastoral] = useState(null);
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [v, p, e, a] = await Promise.allSettled([
          versesAPI.getToday(), pastoralAPI.getLatest(), eventsAPI.getUpcoming({ limit: 3 }), announcementsAPI.getActive()
        ]);
        if (v.status === 'fulfilled') setVerse(v.value.data.data);
        if (p.status === 'fulfilled') setPastoral(p.value.data.data);
        if (e.status === 'fulfilled') setEvents(e.value.data.data || []);
        if (a.status === 'fulfilled') setAnnouncements(a.value.data.data || []);
      } finally { setLoading(false); }
    };
    load();
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const firstName = user?.name?.split(' ')[0] || 'amigo';

  return (
    <div className="animate-fade-in" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-8" style={{ background: '#111111', borderBottom: `1px solid ${BORDER}` }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-sm" style={{ color: MUTED }}>{greeting()},</p>
            <h1 className="font-bold text-xl" style={{ color: TEXT }}>{firstName} 🙏</h1>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: '#1a1a1a', border: `1px solid ${BORDER}`, color: MUTED }}>
            <Bell size={18} />
          </button>
        </div>

        {/* Verse card */}
        {verse ? (
          <div className="rounded-2xl p-4" style={{ background: GOLD_DIM, border: `1px solid rgba(201,168,76,0.25)` }}>
            <p className="text-xs mb-1.5" style={{ color: GOLD }}>✝ Versículo do Dia</p>
            <p className="text-sm font-medium leading-relaxed line-clamp-3" style={{ color: TEXT }}>"{verse.text}"</p>
            <p className="text-xs mt-2 font-semibold" style={{ color: GOLD }}>— {verse.reference}</p>
          </div>
        ) : (
          <div className="rounded-2xl p-4 h-20 animate-pulse" style={{ background: '#1a1a1a' }} />
        )}
      </div>

      <div className="px-4 pt-5 space-y-6 pb-4">
        {/* Quick links */}
        <div className="grid grid-cols-4 gap-2">
          <QuickLink to="/prayer"      icon={Heart}         label="Oração"    iconColor="#ef4444" />
          <QuickLink to="/leadership"  icon={MessageCircle} label="Liderança" iconColor={GOLD} />
          <QuickLink to="/church"      icon={Calendar}      label="Eventos"   iconColor="#f59e0b" />
          <QuickLink to="/bible"       icon={BookOpen}      label="Bíblia"    iconColor="#22c55e" />
        </div>

        {/* Announcements */}
        {announcements.length > 0 && (
          <div>
            <h2 className="section-title">📣 Avisos</h2>
            <div className="space-y-2">
              {announcements.slice(0, 2).map(a => (
                <div key={a.id} className="rounded-2xl p-3"
                  style={{ background: '#111111', border: `1px solid ${BORDER}`, borderLeft: `3px solid ${GOLD}` }}>
                  <p className="font-semibold text-sm" style={{ color: TEXT }}>{a.title}</p>
                  <p className="text-xs mt-0.5 line-clamp-2" style={{ color: MUTED }}>{a.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pastoral message */}
        {pastoral && (
          <div>
            <h2 className="section-title">💬 Palavra do Pastor</h2>
            <div className="rounded-2xl p-5"
              style={{ background: 'linear-gradient(135deg, #1a1200 0%, #2a1e00 100%)', border: `1px solid rgba(201,168,76,0.3)` }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: GOLD_DIM, border: `1px solid rgba(201,168,76,0.3)` }}>
                  <span className="text-lg">👨‍💼</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm mb-1" style={{ color: TEXT }}>{pastoral.title}</p>
                  <p className="text-xs leading-relaxed line-clamp-3" style={{ color: MUTED }}>{pastoral.content}</p>
                  <p className="text-xs mt-2 font-medium" style={{ color: GOLD }}>— {pastoral.authorName}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Events */}
        {events.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-title mb-0">📅 Próximos Eventos</h2>
              <Link to="/church" className="text-xs font-medium flex items-center gap-1" style={{ color: GOLD }}>
                Ver todos <ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-2">
              {events.map(ev => (
                <Link key={ev.id} to={`/church/events/${ev.id}`}>
                  <div className="rounded-2xl p-3 transition-all active:scale-[0.98]"
                    style={{ background: '#111111', border: `1px solid ${BORDER}` }}>
                    <div className="flex gap-3 items-center">
                      <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0"
                        style={{ background: GOLD_DIM, border: `1px solid rgba(201,168,76,0.25)` }}>
                        <span className="text-xs font-bold" style={{ color: GOLD }}>{format(new Date(ev.startDate), 'dd', { locale: ptBR })}</span>
                        <span className="text-[10px] uppercase" style={{ color: GOLD }}>{format(new Date(ev.startDate), 'MMM', { locale: ptBR })}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm" style={{ color: TEXT }}>{ev.title}</p>
                        <p className="text-xs" style={{ color: MUTED }}>{format(new Date(ev.startDate), 'HH:mm')} • {ev.location}</p>
                      </div>
                      <ChevronRight size={16} style={{ color: MUTED }} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Sermons */}
        <div>
          <h2 className="section-title">🎥 Cultos e Mensagens</h2>
          <Link to="/sermons">
            <div className="rounded-2xl p-4 flex items-center gap-4 transition-all active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg, #1a1200 0%, #2a1e00 100%)', border: `1px solid rgba(201,168,76,0.3)` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: GOLD_DIM }}>
                <Play size={22} color={GOLD} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm" style={{ color: TEXT }}>Biblioteca de Pregações</p>
                <p className="text-xs mt-0.5" style={{ color: MUTED }}>Assista cultos e mensagens</p>
              </div>
              <ChevronRight size={18} style={{ color: MUTED }} />
            </div>
          </Link>
        </div>

        {/* Testimonies */}
        <div>
          <h2 className="section-title">⭐ Testemunhos</h2>
          <Link to="/prayer/testimonies">
            <div className="rounded-2xl p-4 flex items-center gap-4 transition-all active:scale-[0.98]"
              style={{ background: '#111111', border: `1px solid ${BORDER}`, borderLeft: `3px solid ${GOLD}` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: GOLD_DIM }}>
                <Star size={22} color={GOLD} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm" style={{ color: TEXT }}>Testemunhos da comunidade</p>
                <p className="text-xs mt-0.5" style={{ color: MUTED }}>Veja como Deus está agindo</p>
              </div>
              <ChevronRight size={16} style={{ color: MUTED }} />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
