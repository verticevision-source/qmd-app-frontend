import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, BookOpen } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea } from '../../components/UI/Input';
import { versesAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const emptyForm = { reference: '', text: '', reflection: '', date: format(new Date(), 'yyyy-MM-dd') };

const AdminDailyVerse = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => { setLoading(true); versesAPI.getAll().then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({ reference: item.reference, text: item.text, reflection: item.reflection || '', date: format(new Date(item.date), 'yyyy-MM-dd') });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.reference || !form.text) return toast.error('Preencha referência e texto');
    setSaving(true);
    try {
      if (editing) await versesAPI.update(editing.id, form);
      else await versesAPI.create(form);
      toast.success('Versículo salvo!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover este versículo?')) return;
    try { await versesAPI.remove(id); toast.success('Removido!'); load(); } catch { toast.error('Erro ao remover'); }
  };

  const columns = [
    { key: 'date', label: 'Data', render: r => format(new Date(r.date), 'dd/MM/yyyy') },
    { key: 'reference', label: 'Referência' },
    { key: 'text', label: 'Texto', render: r => <span className="line-clamp-1 max-w-xs block">{r.text}</span> },
    { key: 'actions', label: '', render: r => (
      <div className="flex gap-2">
        <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-primary-50 rounded-lg text-primary-600"><Edit2 size={15} /></button>
        <button onClick={() => handleDelete(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Versículo do Dia" description="Publique a palavra diária para os membros"
        action={<Button icon={Plus} onClick={openNew}>Novo versículo</Button>} />
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhum versículo cadastrado" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Versículo' : 'Novo Versículo do Dia'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Data" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
          <Input label="Referência" placeholder="Ex: João 3:16" value={form.reference} onChange={e => setForm(p => ({ ...p, reference: e.target.value }))} />
          <Textarea label="Texto do versículo" rows={3} value={form.text} onChange={e => setForm(p => ({ ...p, text: e.target.value }))} />
          <Textarea label="Reflexão (opcional)" rows={3} value={form.reflection} onChange={e => setForm(p => ({ ...p, reflection: e.target.value }))} />
          <Button type="submit" fullWidth loading={saving} icon={BookOpen}>Salvar versículo</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDailyVerse;
