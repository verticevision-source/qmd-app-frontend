import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Plus, ChevronRight } from 'lucide-react';
import Card from '../../components/UI/Card';
import Badge from '../../components/UI/Badge';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea, Select } from '../../components/UI/Input';
import EmptyState from '../../components/UI/EmptyState';
import { messagesAPI } from '../../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import toast from 'react-hot-toast';

const statusConfig = {
  SENT: { label: 'Enviada', color: 'gray' },
  REVIEWING: { label: 'Em análise', color: 'yellow' },
  ANSWERED: { label: 'Respondida', color: 'green' },
};

const Leadership = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ subject: '', message: '', isAnonymous: false, category: 'general' });
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    messagesAPI.getMine().then(r => setItems(r.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject || !form.message) return toast.error('Preencha todos os campos');
    setSubmitting(true);
    try {
      await messagesAPI.create(form);
      toast.success('Mensagem enviada à liderança! 🙏');
      setModalOpen(false);
      setForm({ subject: '', message: '', isAnonymous: false, category: 'general' });
      load();
    } catch { toast.error('Erro ao enviar mensagem'); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="animate-fade-in">
      <div className="gradient-primary px-5 pt-12 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <MessageCircle size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">Falar com a Liderança</h1>
            <p className="text-white/70 text-xs">Estamos aqui para te ouvir e cuidar de você</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <Button fullWidth icon={Plus} onClick={() => setModalOpen(true)} className="mb-4">
          Nova mensagem
        </Button>

        <h2 className="section-title">Suas conversas</h2>
        <div className="space-y-3">
          {loading ? (
            [1,2].map(i => <div key={i} className="h-20 bg-white rounded-2xl animate-pulse" />)
          ) : items.length === 0 ? (
            <EmptyState icon={MessageCircle} title="Nenhuma conversa ainda" description="Envie sua primeira mensagem à liderança" />
          ) : items.map(m => (
            <Link key={m.id} to={`/leadership/${m.id}`}>
              <Card className="p-4 hover:shadow-md active:scale-[0.98] transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-qmd-dark truncate">{m.subject}</p>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-1">{m.message}</p>
                    <p className="text-gray-400 text-xs mt-1">{format(new Date(m.createdAt), "dd 'de' MMM, HH:mm", { locale: ptBR })}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Badge color={statusConfig[m.status].color}>{statusConfig[m.status].label}</Badge>
                    <ChevronRight size={16} className="text-gray-300" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nova Mensagem">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select label="Categoria" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
            <option value="general">Mensagem geral</option>
            <option value="counseling">Pedido de aconselhamento</option>
            <option value="question">Dúvida / Pergunta</option>
          </Select>
          <Input label="Assunto" placeholder="Sobre o que você quer falar?" value={form.subject}
            onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} />
          <Textarea label="Mensagem" placeholder="Escreva sua mensagem com confiança..." rows={5}
            value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
          <label className="flex items-center gap-2 cursor-pointer bg-gray-50 p-3 rounded-xl">
            <input type="checkbox" checked={form.isAnonymous} onChange={e => setForm(p => ({ ...p, isAnonymous: e.target.checked }))}
              className="w-5 h-5 accent-primary-600" />
            <div>
              <p className="text-sm text-gray-700">Enviar anonimamente</p>
              <p className="text-xs text-gray-400">Para assuntos sensíveis, sua identidade ficará protegida</p>
            </div>
          </label>
          <Button type="submit" fullWidth loading={submitting}>Enviar mensagem</Button>
        </form>
      </Modal>
    </div>
  );
};

export default Leadership;
