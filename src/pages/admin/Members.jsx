import { useState, useEffect } from 'react';
import { Search, UserCheck, UserX } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Input from '../../components/UI/Input';
import { usersAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const AdminMembers = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const load = () => {
    setLoading(true);
    usersAPI.getAll({ limit: 50, role: 'MEMBER', search }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [search]);

  const handleToggleActive = async (user) => {
    try {
      await usersAPI.toggleActive(user.id);
      toast.success(user.isActive ? 'Membro desativado' : 'Membro ativado');
      load();
    } catch { toast.error('Erro ao atualizar'); }
  };

  const columns = [
    { key: 'name', label: 'Nome', render: r => (
      <div>
        <p className="font-medium text-gray-800">{r.name}</p>
        <p className="text-xs text-gray-500">{r.email}</p>
      </div>
    )},
    { key: 'phone', label: 'Telefone', render: r => r.phone || '—' },
    { key: 'createdAt', label: 'Membro desde', render: r => format(new Date(r.createdAt), 'dd/MM/yyyy') },
    { key: 'isActive', label: 'Status', render: r => <Badge color={r.isActive ? 'green' : 'red'}>{r.isActive ? 'Ativo' : 'Inativo'}</Badge> },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => handleToggleActive(r)}
        className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${r.isActive ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}`}>
        {r.isActive ? <><UserX size={14} /> Desativar</> : <><UserCheck size={14} /> Ativar</>}
      </button>
    )},
  ];

  return (
    <div className="admin-page">
      <PageHeader title="Membros" description="Gerencie os membros da igreja" />
      <div className="mb-4 max-w-sm">
        <Input placeholder="Buscar por nome ou e-mail..." icon={Search} value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhum membro encontrado" />
    </div>
  );
};

export default AdminMembers;
