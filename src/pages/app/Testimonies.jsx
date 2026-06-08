import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Star, Plus } from 'lucide-react';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea } from '../../components/UI/Input';
import EmptyState from '../../components/UI/EmptyState';
import { testimoniesAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Testimonies = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', isAnonymous: false });
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    testimoniesAPI.getAll({ limit: 30 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return toast.error('Preencha todos os campos');
    setSubmitting(true);
    try {
      await testimoniesAPI.create(form);
      toast.success('Testemunho enviado para aprovação da liderança! 🙌');
      setModalOpen(false);
      setForm({ title: '', content: '', isAnonymous: false });
    } catch { toast.error('Erro ao enviar testemunho'); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="animate-fade-in">
      <div className="gradient-primary px-5 pt-12 pb-6 flex items-center gap-3">
        <Link to="/prayer" className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
          <ChevronLeft size={18} className="text-white" />
        </Link>
        <div className="flex-1">
          <h1 className="text-white font-bold text-lg">Testemunhos</h1>
          <p className="text-white/70 text-xs">Histórias reais de fé e milagres</p>
        </div>
      </div>

      <div className="px-4 py-4">
        <Button fullWidth icon={Plus} onClick={() => setModalOpen(true)} className="mb-4">
          Compartilhar meu testemunho
        </Button>

        <div className="space-y-3">
          {loading ? (
            [1,2].map(i => <div key={i} className="h-32 bg-white rounded-2xl animate-pulse" />)
          ) : items.length === 0 ? (
            <EmptyState icon={Star} title="Nenhum testemunho ainda" description="Seja o primeiro a compartilhar como Deus tem agido!" />
          ) : items.map(t => (
            <Card key={t.id} className="p-4 border-l-4 border-amber-400">
              <div className="flex items-center gap-2 mb-2">
                <Star size={16} className="text-amber-400" fill="currentColor" />
                <p className="font-semibold text-sm text-qmd-dark">{t.title}</p>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{t.content}</p>
              <p className="text-gray-400 text-xs mt-3">— {t.authorName}</p>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Compartilhar Testemunho">
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-gray-500 bg-amber-50 p-3 rounded-xl">
            ℹ️ Seu testemunho passará por aprovação da liderança antes de ser exibido publicamente.
          </p>
          <Input label="Título" placeholder="Ex: Deus restaurou minha família" value={form.title}
            onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          <Textarea label="Seu testemunho" placeholder="Conte como Deus agiu em sua vida..." rows={5}
            value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} />
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isAnonymous} onChange={e => setForm(p => ({ ...p, isAnonymous: e.target.checked }))}
              className="w-5 h-5 accent-primary-600" />
            <span className="text-sm text-gray-700">Publicar como anônimo</span>
          </label>
          <Button type="submit" fullWidth loading={submitting}>Enviar para aprovação</Button>
        </form>
      </Modal>
    </div>
  );
};

export default Testimonies;
