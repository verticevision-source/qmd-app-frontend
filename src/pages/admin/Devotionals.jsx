import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea, Select } from '../../components/UI/Input';
import { devotionalsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const THEMES = ['Fé', 'Ansiedade', 'Família', 'Oração', 'Propósito', 'Casamento', 'Jovens'];
const emptyForm = { title: '', theme: 'Fé', content: '', verseRef: '', verseText: '', authorName: '' };

const AdminDevotionals = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => { setLoading(true); devotionalsAPI.getAll({ limit: 50 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({ title: item.title, theme: item.theme, content: item.content, verseRef: item.verseRef || '', verseText: item.verseText || '', authorName: item.authorName || '' });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return toast.error('Preencha título e conteúdo');
    setSaving(true);
    try {
      if (editing) await devotionalsAPI.update(editing.id, form);
      else await devotionalsAPI.create(form);
      toast.success('Devocional salvo!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover este devocional?')) return;
    try { await devotionalsAPI.remove(id); toast.success('Removido!'); load(); } catch { toast.error('Erro ao remover'); }
  };

  const columns = [
    { key: 'title', label: 'Título' },
    { key: 'theme', label: 'Tema', render: r => <Badge color="purple">{r.theme}</Badge> },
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
      <PageHeader title="Devocionais e Estudos" description="Conteúdos por tema para crescimento espiritual"
        action={<Button icon={Plus} onClick={openNew}>Novo devocional</Button>} />
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhum devocional cadastrado" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Devocional' : 'Novo Devocional'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Título" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          <Select label="Tema" value={form.theme} onChange={e => setForm(p => ({ ...p, theme: e.target.value }))}>
            {THEMES.map(t => <option key={t} value={t}>{t}</option>)}
          </Select>
          <Textarea label="Conteúdo" rows={6} value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Referência do versículo" placeholder="Ex: João 3:16" value={form.verseRef} onChange={e => setForm(p => ({ ...p, verseRef: e.target.value }))} />
            <Input label="Autor" value={form.authorName} onChange={e => setForm(p => ({ ...p, authorName: e.target.value }))} />
          </div>
          <Textarea label="Texto do versículo" rows={2} value={form.verseText} onChange={e => setForm(p => ({ ...p, verseText: e.target.value }))} />
          <Button type="submit" fullWidth loading={saving}>Publicar devocional</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDevotionals;
