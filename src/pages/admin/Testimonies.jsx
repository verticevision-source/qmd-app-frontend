import { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import EmptyState from '../../components/UI/EmptyState';
import { testimoniesAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const AdminTestimonies = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); testimoniesAPI.getAllAdmin({ limit: 50 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleApprove = async (id) => {
    try { await testimoniesAPI.approve(id); toast.success('Testemunho aprovado!'); load(); } catch { toast.error('Erro ao aprovar'); }
  };
  const handleReject = async (id) => {
    if (!confirm('Rejeitar este testemunho?')) return;
    try { await testimoniesAPI.reject(id); toast.success('Testemunho rejeitado'); load(); } catch { toast.error('Erro ao rejeitar'); }
  };

  const columns = [
    { key: 'createdAt', label: 'Data', render: r => format(new Date(r.createdAt), 'dd/MM/yyyy') },
    { key: 'title', label: 'Testemunho', render: r => (
      <div>
        <p className="font-medium text-gray-800">{r.title}</p>
        <p className="text-xs text-gray-500 line-clamp-1">{r.content}</p>
      </div>
    )},
    { key: 'authorName', label: 'Autor', render: r => r.isAnonymous ? <span className="italic text-gray-400">Anônimo</span> : (r.authorName || r.author?.name || '—') },
    { key: 'status', label: 'Status', render: r => r.isApproved
      ? <Badge color="green">Aprovado</Badge>
      : (r.isRejected ? <Badge color="red">Rejeitado</Badge> : <Badge color="yellow">Pendente</Badge>)
    },
    { key: 'actions', label: '', render: r => (!r.isApproved && !r.isRejected) ? (
      <div className="flex gap-2">
        <button onClick={() => handleApprove(r.id)} className="p-1.5 hover:bg-green-50 rounded-lg text-green-600" title="Aprovar"><Check size={16} /></button>
        <button onClick={() => handleReject(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-500" title="Rejeitar"><X size={16} /></button>
      </div>
    ) : null },
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Testemunhos" description="Aprove ou rejeite testemunhos enviados pelos membros" />
      {!loading && items.length === 0
        ? <EmptyState title="Nenhum testemunho" description="Ainda não há testemunhos enviados." />
        : <DataTable columns={columns} data={items} loading={loading} />}
    </div>
  );
};

export default AdminTestimonies;
