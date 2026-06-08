import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Radio } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea, Select } from '../../components/UI/Input';
import { sermonsAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const emptyForm = { title: '', preacher: '', categoryId: '', date: '', videoUrl: '', description: '', verseRefs: '', duration: '', isLive: false };

const AdminSermons = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([sermonsAPI.getAll({ limit: 50 }), sermonsAPI.getCategories()])
      .then(([s, c]) => { setItems(s.data.data || []); setCategories(c.data.data || []); })
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title, preacher: item.preacher || '', categoryId: item.categoryId || '',
      date: format(new Date(item.date), 'yyyy-MM-dd'), videoUrl: item.videoUrl || '',
      description: item.description || '', verseRefs: item.verseRefs || '',
      duration: item.duration || '', isLive: item.isLive || false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.preacher || !form.date) return toast.error('Preencha título, pregador e data');
    setSaving(true);
    try {
      if (editing) await sermonsAPI.update(editing.id, form);
      else await sermonsAPI.create(form);
      toast.success('Mensagem salva!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover esta mensagem?')) return;
    try { await sermonsAPI.remove(id); toast.success('Removida!'); load(); } catch { toast.error('Erro ao remover'); }
  };

  const columns = [
    { key: 'date', label: 'Data', render: r => format(new Date(r.date), 'dd/MM/yyyy') },
    { key: 'title', label: 'Título', render: r => (
      <div className="flex items-center gap-2">
        {r.isLive && <Radio size={14} className="text-red-500" />}
        <span>{r.title}</span>
      </div>
    )},
    { key: 'preacher', label: 'Pregador' },
    { key: 'category', label: 'Categoria', render: r => r.category ? <Badge color="purple">{r.category.name}</Badge> : '—' },
    { key: 'actions', label: '', render: r => (
      <div className="flex gap-2">
        <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-primary-50 rounded-lg text-primary-600"><Edit2 size={15} /></button>
        <button onClick={() => handleDelete(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Cultos e Mensagens" description="Gerencie a biblioteca de pregações"
        action={<Button icon={Plus} onClick={openNew}>Nova mensagem</Button>} />
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhuma mensagem cadastrada" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Mensagem' : 'Nova Mensagem'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Título" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Pregador" value={form.preacher} onChange={e => setForm(p => ({ ...p, preacher: e.target.value }))} />
            <Input label="Data" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select label="Categoria" value={form.categoryId} onChange={e => setForm(p => ({ ...p, categoryId: e.target.value }))}>
              <option value="">Selecione...</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
            <Input label="Duração (min)" type="number" value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} />
          </div>
          <Input label="URL do vídeo (YouTube)" value={form.videoUrl} onChange={e => setForm(p => ({ ...p, videoUrl: e.target.value }))} />
          <Input label="Versículos usados" value={form.verseRefs} onChange={e => setForm(p => ({ ...p, verseRefs: e.target.value }))} placeholder="Ex: João 3:16, Salmos 23" />
          <Textarea label="Descrição" rows={3} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isLive} onChange={e => setForm(p => ({ ...p, isLive: e.target.checked }))} className="w-5 h-5 accent-primary-600" />
            <span className="text-sm text-gray-700">Transmissão ao vivo agora</span>
          </label>
          <Button type="submit" fullWidth loading={saving}>Salvar mensagem</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSermons;
