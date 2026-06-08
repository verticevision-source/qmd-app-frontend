import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, MapPin, Calendar, Clock, Users, Check } from 'lucide-react';
import Button from '../../components/UI/Button';
import { eventsAPI } from '../../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import toast from 'react-hot-toast';

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const load = () => eventsAPI.getById(id).then(r => setEvent(r.data.data));
  useEffect(() => { load(); }, [id]);

  const handleConfirm = async () => {
    setConfirming(true);
    try {
      const r = await eventsAPI.confirm(id);
      toast.success(r.data.message);
      load();
    } catch { toast.error('Faça login para confirmar presença'); }
    finally { setConfirming(false); }
  };

  if (!event) return <div className="p-6"><div className="h-60 bg-gray-100 rounded-2xl animate-pulse" /></div>;

  return (
    <div className="animate-fade-in pb-6">
      <div className="gradient-primary px-5 pt-12 pb-10 relative">
        <Link to="/church" className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center mb-4">
          <ChevronLeft size={18} className="text-white" />
        </Link>
        <h1 className="text-white font-bold text-xl">{event.title}</h1>
        <p className="text-white/70 text-sm mt-1">{event.type === 'culto' ? '⛪ Culto' : event.type === 'celula' ? '👥 Célula' : '🎉 Evento'}</p>
      </div>

      <div className="px-5 -mt-5 space-y-4">
        <div className="card p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center"><Calendar size={16} className="text-primary-600" /></div>
            <div>
              <p className="text-xs text-gray-400">Data</p>
              <p className="text-sm font-medium text-qmd-dark">{format(new Date(event.startDate), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center"><Clock size={16} className="text-primary-600" /></div>
            <div>
              <p className="text-xs text-gray-400">Horário</p>
              <p className="text-sm font-medium text-qmd-dark">
                {format(new Date(event.startDate), 'HH:mm')}{event.endDate && ` - ${format(new Date(event.endDate), 'HH:mm')}`}
              </p>
            </div>
          </div>
          {event.location && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center"><MapPin size={16} className="text-primary-600" /></div>
              <div>
                <p className="text-xs text-gray-400">Local</p>
                <p className="text-sm font-medium text-qmd-dark">{event.location}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center"><Users size={16} className="text-primary-600" /></div>
            <div>
              <p className="text-xs text-gray-400">Confirmações</p>
              <p className="text-sm font-medium text-qmd-dark">{event._count?.confirmations || 0} pessoas confirmaram presença</p>
            </div>
          </div>
        </div>

        {event.description && (
          <div className="card p-4">
            <p className="text-sm font-semibold text-qmd-dark mb-2">Sobre o evento</p>
            <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
          </div>
        )}

        <Button fullWidth size="lg" loading={confirming} onClick={handleConfirm}
          variant={event.confirmed ? 'secondary' : 'primary'} icon={event.confirmed ? Check : undefined}>
          {event.confirmed ? 'Presença confirmada!' : 'Confirmar presença'}
        </Button>
      </div>
    </div>
  );
};

export default EventDetail;
