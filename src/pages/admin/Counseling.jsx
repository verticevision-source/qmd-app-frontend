import { useState, useEffect } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import Badge from '../../components/UI/Badge';
import EmptyState from '../../components/UI/EmptyState';
import { Textarea } from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import { messagesAPI } from '../../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import toast from 'react-hot-toast';

const statusConfig = {
  SENT: { label: 'Enviado', color: 'gray' },
  REVIEWING: { label: 'Em análise', color: 'yellow' },
  ANSWERED: { label: 'Respondido', color: 'green' },
};

const AdminCounseling = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);

  const load = () => {
    setLoading(true);
    messagesAPI.getLeadership({ limit: 50 }).then(r => {
      const data = r.data.data || [];
      setItems(data);
      if (active) setActive(data.find(d => d.id === active.id) || null);
    }).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openConversation = async (item) => {
    setActive(item);
    setReply('');
    if (item.status === 'SENT') {
      try { await messagesAPI.updateStatus(item.id, 'REVIEWING'); load(); } catch {}
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setSending(true);
    try {
      await messagesAPI.reply(active.id, { content: reply });
      toast.success('Resposta enviada!');
      setReply('');
      load();
    } catch { toast.error('Erro ao enviar resposta'); }
    finally { setSending(false); }
  };

  return (
    <div className="admin-page">
      <PageHeader title="Aconselhamentos e Mensagens" description="Converse com os membros que buscam apoio da liderança" />

      {!loading && items.length === 0 ? (
        <EmptyState icon={MessageCircle} title="Nenhuma mensagem" description="Ainda não há mensagens enviadas para a liderança." />
      ) : (
        <div className="grid lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2 card !p-0 overflow-hidden divide-y divide-gray-100 max-h-[70vh] overflow-y-auto">
            {items.map(item => (
              <button key={item.id} onClick={() => openConversation(item)}
                className={`w-full text-left p-4 hover:bg-primary-50/50 transition-colors ${active?.id === item.id ? 'bg-primary-50' : ''}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-800 text-sm">{item.isAnonymous ? 'Anônimo' : (item.author?.name || 'Membro')}</span>
                  <Badge color={statusConfig[item.status]?.color}>{statusConfig[item.status]?.label}</Badge>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{item.content}</p>
                <p className="text-[11px] text-gray-400 mt-1">{format(new Date(item.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 card">
            {!active ? (
              <EmptyState icon={MessageCircle} title="Selecione uma conversa" description="Escolha uma mensagem na lista para visualizar e responder." />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div>
                    <p className="font-semibold text-gray-800">{active.isAnonymous ? 'Anônimo' : (active.author?.name || 'Membro')}</p>
                    <p className="text-xs text-gray-400">{format(new Date(active.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })} · {active.category || 'geral'}</p>
                  </div>
                  <Badge color={statusConfig[active.status]?.color}>{statusConfig[active.status]?.label}</Badge>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4 text-sm text-gray-700">{active.content}</div>

                {active.replies?.map(r => (
                  <div key={r.id} className="bg-primary-50 rounded-2xl p-4 text-sm text-gray-700 ml-6">
                    <p className="text-xs font-medium text-primary-700 mb-1">{r.author?.name || 'Liderança'}</p>
                    {r.content}
                  </div>
                ))}

                <form onSubmit={handleReply} className="flex gap-2 items-end pt-2">
                  <div className="flex-1">
                    <Textarea rows={2} placeholder="Escreva uma resposta..." value={reply} onChange={e => setReply(e.target.value)} />
                  </div>
                  <Button type="submit" icon={Send} loading={sending}>Enviar</Button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCounseling;
