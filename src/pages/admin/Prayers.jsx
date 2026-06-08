import { useState, useEffect } from 'react';
import { CheckCircle, Heart, Lock, Globe } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import EmptyState from '../../components/UI/EmptyState';
import { prayersAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const AdminPrayers = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); prayersAPI.getAllAdmin({ limit: 50 }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleAnswered = async (id) => {
    try { await prayersAPI.markAnswered(id); toast.success('Marcado como respondido!'); load(); } catch { toast.error('Erro ao atualizar'); }
  };

  const columns = [
    { key: 'createdAt', label: 'Data', render: r => format(new Date(r.createdAt), 'dd/MM/yyyy') },
    { key: 'title', label: 'Pedido', render: r => (
      <div>
        <p className="font-medium text-gray-800">{r.title}</p>
        <p className="text-xs text-gray-500 line-clamp-1">{r.description}</p>
      </div>
    )},
    { key: 'authorName', label: 'Autor', render: r => r.isAnonymous ? <span className="italic text-gray-400">Anônimo</span> : (r.author?.name || '—') },
    { key: 'visibility', label: 'Visibilidade', render: r => (
      <Badge color={r.visibility === 'PUBLIC' ? 'green' : 'gray'}>
        <span className="flex items-center gap-1">{r.visibility === 'PUBLIC' ? <Globe size={12} /> : <Lock size={12} />} {r.visibility === 'PUBLIC' ? 'Público' : 'Privado'}</span>
      </Badge>
    )},
    { key: 'intercessions', label: 'Orando', render: r => (
      <span className="flex items-center gap-1 text-sm text-gray-600"><Heart size={14} className="text-red-400" /> {r._count?.intercessions || 0}</span>
    )},
    { key: 'status', label: 'Status', render: r => r.isAnswered
      ? <Badge color="green">Respondido</Badge>
      : <button onClick={() => handleAnswered(r.id)} className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-800 font-medium">
          <CheckCircle size={14} /> Marcar respondido
        </button>
    },
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Pedidos de Oração" description="Acompanhe e gerencie os pedidos da comunidade" />
      {!loading && items.length === 0
        ? <EmptyState title="Nenhum pedido de oração" description="Ainda não há pedidos cadastrados." />
        : <DataTable columns={columns} data={items} loading={loading} />}
    </div>
  );
};

export default AdminPrayers;
