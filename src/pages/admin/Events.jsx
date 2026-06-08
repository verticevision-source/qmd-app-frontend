import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input, { Textarea, Select } from '../../components/UI/Input';
import { eventsAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const emptyForm = { title: '', description: '', location: '', startDate: '', endDate: '', type: 'culto', streamUrl: '', isRecurring: false };
const typeColors = { culto: 'purple', celula: 'green', evento: 'yellow', reuniao: 'blue' };

const AdminEvents = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => { setLoading(true); eventsAPI.getAll({ limit: 50 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title, description: item.description || '', location: item.location || '',
      startDate: format(new Date(item.startDate), "yyyy-MM-dd'T'HH:mm"),
      endDate: item.endDate ? format(new Date(item.endDate), "yyyy-MM-dd'T'HH:mm") : '',
      type: item.type || 'culto', streamUrl: item.streamUrl || '', isRecurring: item.isRecurring,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.startDate) return toast.error('Preencha título e data');
    setSaving(true);
    try {
      if (editing) await eventsAPI.update(editing.id, form);
      else await eventsAPI.create(form);
      toast.success('Evento salvo!');
      setModalOpen(false);
      load();
    } catch { toast.error('Erro ao salvar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover este evento?')) return;
    try { await eventsAPI.remove(id); toast.success('Removido!'); load(); } catch { toast.error('Erro ao remover'); }
  };

  const columns = [
    { key: 'startDate', label: 'Data', render: r => format(new Date(r.startDate), 'dd/MM/yyyy HH:mm') },
    { key: 'title', label: 'Título' },
    { key: 'type', label: 'Tipo', render: r => <Badge color={typeColors[r.type] || 'purple'}>{r.type}</Badge> },
    { key: 'confirmations', label: 'Confirmações', render: r => r._count?.confirmations || 0 },
    { key: 'actions', label: '', render: r => (
      <div className="flex gap-2">
        <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-primary-50 rounded-lg text-primary-600"><Edit2 size={15} /></button>
        <button onClick={() => handleDelete(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Eventos e Programação" description="Gerencie cultos, células e eventos da igreja"
        action={<Button icon={Plus} onClick={openNew}>Novo evento</Button>} />
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhum evento cadastrado" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Evento' : 'Novo Evento'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Título" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          <Textarea label="Descrição" rows={3} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Data/hora início" type="datetime-local" value={form.startDate} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} />
            <Input label="Data/hora fim" type="datetime-local" value={form.endDate} onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Local" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
            <Select label="Tipo" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
              <option value="culto">Culto</option>
              <option value="celula">Célula</option>
              <option value="evento">Evento</option>
              <option value="reuniao">Reunião</option>
            </Select>
          </div>
          <Input label="Link de transmissão (opcional)" value={form.streamUrl} onChange={e => setForm(p => ({ ...p, streamUrl: e.target.value }))} />
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isRecurring} onChange={e => setForm(p => ({ ...p, isRecurring: e.target.checked }))} className="w-5 h-5 accent-primary-600" />
            <span className="text-sm text-gray-700">Evento recorrente</span>
          </label>
          <Button type="submit" fullWidth loading={saving}>Salvar evento</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminEvents;
