import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Pin } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea } from '../../components/UI/Input';
import { announcementsAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const emptyForm = { title: '', content: '', imageUrl: '', isPinned: false, expiresAt: '' };

const AdminAnnouncements = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => { setLoading(true); announcementsAPI.getAll({ limit: 50 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title, content: item.content, imageUrl: item.imageUrl || '',
      isPinned: item.isPinned, expiresAt: item.expiresAt ? format(new Date(item.expiresAt), 'yyyy-MM-dd') : '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return toast.error('Preencha título e conteúdo');
    setSaving(true);
    try {
      if (editing) await announcementsAPI.update(editing.id, form);
      else await announcementsAPI.create(form);
      toast.success('Aviso salvo!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover este aviso?')) return;
    try { await announcementsAPI.remove(id); toast.success('Removido!'); load(); } catch { toast.error('Erro ao remover'); }
  };

  const columns = [
    { key: 'title', label: 'Título', render: r => (
      <div className="flex items-center gap-2">
        {r.isPinned && <Pin size={14} className="text-primary-600" />}
        <span>{r.title}</span>
      </div>
    )},
    { key: 'createdAt', label: 'Publicado em', render: r => format(new Date(r.createdAt), 'dd/MM/yyyy') },
    { key: 'isPinned', label: 'Fixado', render: r => <Badge color={r.isPinned ? 'purple' : 'gray'}>{r.isPinned ? 'Sim' : 'Não'}</Badge> },
    { key: 'actions', label: '', render: r => (
      <div className="flex gap-2">
        <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-primary-50 rounded-lg text-primary-600"><Edit2 size={15} /></button>
        <button onClick={() => handleDelete(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Avisos e Recados" description="Comunicados para a igreja"
        action={<Button icon={Plus} onClick={openNew}>Novo aviso</Button>} />
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhum aviso publicado" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Aviso' : 'Novo Aviso'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Título" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          <Textarea label="Conteúdo" rows={4} value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} />
          <Input label="Imagem (URL, opcional)" value={form.imageUrl} onChange={e => setForm(p => ({ ...p, imageUrl: e.target.value }))} />
          <Input label="Expira em (opcional)" type="date" value={form.expiresAt} onChange={e => setForm(p => ({ ...p, expiresAt: e.target.value }))} />
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isPinned} onChange={e => setForm(p => ({ ...p, isPinned: e.target.checked }))} className="w-5 h-5 accent-primary-600" />
            <span className="text-sm text-gray-700">Fixar no topo</span>
          </label>
          <Button type="submit" fullWidth loading={saving}>Salvar aviso</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminAnnouncements;
