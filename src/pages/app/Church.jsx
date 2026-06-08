import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Megaphone, ChevronRight } from 'lucide-react';
import EmptyState from '../../components/UI/EmptyState';
import { eventsAPI, announcementsAPI } from '../../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const G = '#c9a84c';
const T = '#f0ece0';
const M = '#6b6b6b';
const B = '#2a2a2a';

const typeColors = {
  culto:   { bg: 'rgba(201,168,76,0.12)', text: '#c9a84c' },
  celula:  { bg: 'rgba(34,197,94,0.12)',  text: '#4ade80' },
  evento:  { bg: 'rgba(245,158,11,0.15)', text: '#fbbf24' },
  reuniao: { bg: 'rgba(59,130,246,0.12)', text: '#60a5fa' },
};
const typeLabels = { culto: 'Culto', celula: 'Célula', evento: 'Evento', reuniao: 'Reunião' };

const Church = () => {
  const [tab, setTab] = useState('events');
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.allSettled([eventsAPI.getAll({ limit: 30 }), announcementsAPI.getActive()])
      .then(([e, a]) => {
        if (e.status === 'fulfilled') setEvents(e.value.data.data || []);
        if (a.status === 'fulfilled') setAnnouncements(a.value.data.data || []);
      }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6" style={{ background: '#111111', borderBottom: `1px solid ${B}` }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)` }}>
            <Calendar size={20} style={{ color: G }} />
          </div>
          <div>
            <h1 className="font-bold text-lg" style={{ color: T }}>Igreja</h1>
            <p className="text-xs" style={{ color: M }}>Avisos, agenda e eventos</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10" style={{ background: '#0a0a0a', borderBottom: `1px solid ${B}` }}>
        <div className="flex px-4 max-w-md mx-auto">
          {[['events', '📅 Eventos'], ['announcements', '📣 Avisos']].map(([t, label]) => (
            <button key={t} onClick={() => setTab(t)}
              className="flex-1 py-3 text-sm font-semibold transition-colors"
              style={{ borderBottom: `2px solid ${tab === t ? G : 'transparent'}`, color: tab === t ? G : M }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: '#111111' }} />)
        ) : tab === 'events' ? (
          events.length === 0
            ? <EmptyState icon={Calendar} title="Nenhum evento programado" />
            : events.map(ev => {
              const typeColor = typeColors[ev.type] || typeColors.evento;
              const typeLabel = typeLabels[ev.type] || 'Evento';
              return (
                <Link key={ev.id} to={`/church/events/${ev.id}`}>
                  <div className="p-4 rounded-2xl transition-all active:scale-[0.98]"
                    style={{ background: '#111111', border: `1px solid ${B}` }}>
                    <div className="flex gap-3">
                      {/* Date badge */}
                      <div className="w-14 h-14 rounded-xl flex flex-col items-center justify-center shrink-0"
                        style={{ background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)` }}>
                        <span className="text-base font-bold leading-none" style={{ color: G }}>
                          {format(new Date(ev.startDate), 'dd')}
                        </span>
                        <span className="text-[10px] uppercase leading-none mt-1" style={{ color: G }}>
                          {format(new Date(ev.startDate), 'MMM', { locale: ptBR })}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                            style={{ background: typeColor.bg, color: typeColor.text }}>
                            {typeLabel}
                          </span>
                          {ev.isRecurring && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                              style={{ background: 'rgba(255,255,255,0.06)', color: '#9ca3af' }}>
                              Recorrente
                            </span>
                          )}
                        </div>
                        <p className="font-semibold text-sm" style={{ color: T }}>{ev.title}</p>
                        <p className="text-xs flex items-center gap-1 mt-1" style={{ color: M }}>
                          <MapPin size={11} /> {ev.location}
                        </p>
                        <p className="text-xs" style={{ color: M }}>
                          {format(new Date(ev.startDate), "dd/MM 'às' HH:mm")} • {ev._count?.confirmations || 0} confirmados
                        </p>
                      </div>
                      <ChevronRight size={16} className="shrink-0 self-center" style={{ color: M }} />
                    </div>
                  </div>
                </Link>
              );
            })
        ) : (
          announcements.length === 0
            ? <EmptyState icon={Megaphone} title="Nenhum aviso no momento" />
            : announcements.map(a => (
              <div key={a.id} className="p-4 rounded-2xl"
                style={{ background: '#111111', border: `1px solid ${B}`, borderLeft: a.isPinned ? `3px solid ${G}` : undefined }}>
                {a.isPinned && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full mb-2 inline-block"
                    style={{ background: 'rgba(201,168,76,0.12)', color: G }}>
                    📌 Fixado
                  </span>
                )}
                <p className="font-semibold text-sm mb-1" style={{ color: T }}>{a.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: M }}>{a.content}</p>
                <p className="text-xs mt-2" style={{ color: '#3a3a3a' }}>{format(new Date(a.createdAt), "dd/MM/yyyy")}</p>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default Church;
