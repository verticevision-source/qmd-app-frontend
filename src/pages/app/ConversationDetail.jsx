import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Badge from '../../components/UI/Badge';
import { messagesAPI } from '../../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const statusConfig = {
  SENT: { label: 'Enviada', color: 'gray' },
  REVIEWING: { label: 'Em análise', color: 'yellow' },
  ANSWERED: { label: 'Respondida', color: 'green' },
};

const ConversationDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    messagesAPI.getMine().then(r => setItem((r.data.data || []).find(m => m.id === id)));
  }, [id]);

  if (!item) return <div className="p-6"><div className="h-40 bg-gray-100 rounded-2xl animate-pulse" /></div>;

  return (
    <div className="animate-fade-in">
      <div className="gradient-primary px-5 pt-12 pb-6 flex items-start gap-3">
        <Link to="/leadership" className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center shrink-0">
          <ChevronLeft size={18} className="text-white" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-white font-bold text-base truncate">{item.subject}</h1>
          <Badge color={statusConfig[item.status].color} className="!bg-white/20 !text-white mt-1">{statusConfig[item.status].label}</Badge>
        </div>
      </div>

      <div className="px-4 py-5 space-y-4">
        {/* Original message */}
        <div className="flex justify-end">
          <div className="bg-primary-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
            <p className="text-sm leading-relaxed">{item.message}</p>
            <p className="text-white/60 text-[10px] mt-1.5">{format(new Date(item.createdAt), "dd/MM/yyyy 'às' HH:mm")}</p>
          </div>
        </div>

        {/* Replies */}
        {item.replies?.map(r => (
          <div key={r.id} className="flex justify-start">
            <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] shadow-sm">
              <p className="text-xs font-semibold text-primary-600 mb-1">{r.author?.name} • Liderança</p>
              <p className="text-sm text-gray-700 leading-relaxed">{r.content}</p>
              <p className="text-gray-400 text-[10px] mt-1.5">{format(new Date(r.createdAt), "dd/MM/yyyy 'às' HH:mm")}</p>
            </div>
          </div>
        ))}

        {item.status !== 'ANSWERED' && (
          <div className="text-center py-4">
            <p className="text-sm text-gray-400">⏳ Aguardando resposta da liderança...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationDetail;
