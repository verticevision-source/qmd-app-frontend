import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea } from '../../components/UI/Input';
import { pastoralAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const emptyForm = { title: '', content: '', imageUrl: '' };

const AdminPastoral = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => { setLoading(true); pastoralAPI.getAll({ limit: 50 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => { setEditing(item); setForm({ title: item.title, content: item.content, imageUrl: item.imageUrl || '' }); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return toast.error('Preencha título e conteúdo');
    setSaving(true);
    try {
      if (editing) await pastoralAPI.update(editing.id, form);
      else await pastoralAPI.create(form);
      toast.success('Mensagem salva!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover esta mensagem?')) return;
    try { await pastoralAPI.remove(id); toast.success('Removida!'); load(); } catch { toast.error('Erro ao remover'); }
  };

  const columns = [
    { key: 'publishedAt', label: 'Data', render: r => format(new Date(r.publishedAt), 'dd/MM/yyyy') },
    { key: 'title', label: 'Título' },
    { key: 'authorName', label: 'Autor' },
    { key: 'actions', label: '', render: r => (
      <div className="flex gap-2">
        <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-primary-50 rounded-lg text-primary-600"><Edit2 size={15} /></button>
        <button onClick={() => handleDelete(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Mensagens Pastorais" description="Compartilhe palavras de encorajamento com a igreja"
        action={<Button icon={Plus} onClick={openNew}>Nova mensagem</Button>} />
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhuma mensagem cadastrada" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Mensagem' : 'Nova Mensagem Pastoral'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Título" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          <Textarea label="Conteúdo" rows={6} value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} />
          <Input label="URL da imagem (opcional)" value={form.imageUrl} onChange={e => setForm(p => ({ ...p, imageUrl: e.target.value }))} />
          <Button type="submit" fullWidth loading={saving}>Publicar mensagem</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminPastoral;
