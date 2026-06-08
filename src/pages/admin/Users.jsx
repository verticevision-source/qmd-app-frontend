import { useState, useEffect } from 'react';
import { Search, UserCheck, UserX } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import DataTable from '../../components/UI/DataTable';
import Badge from '../../components/UI/Badge';
import Input, { Select } from '../../components/UI/Input';
import { usersAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const roleColors = { ADMIN: 'purple', LEADER: 'blue', MEMBER: 'gray' };
const roleLabels = { ADMIN: 'Administrador', LEADER: 'Pastor/Liderança', MEMBER: 'Membro' };

const AdminUsers = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const load = () => {
    setLoading(true);
    usersAPI.getAll({ limit: 50, search, role: roleFilter || undefined }).then(r => setItems(r.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [search, roleFilter]);

  const handleRoleChange = async (user, role) => {
    if (role === user.role) return;
    try { await usersAPI.updateRole(user.id, role); toast.success('Função atualizada!'); load(); } catch { toast.error('Erro ao atualizar função'); }
  };

  const handleToggleActive = async (user) => {
    try { await usersAPI.toggleActive(user.id); toast.success(user.isActive ? 'Usuário desativado' : 'Usuário ativado'); load(); } catch { toast.error('Erro ao atualizar'); }
  };

  const columns = [
    { key: 'name', label: 'Nome', render: r => (
      <div>
        <p className="font-medium text-gray-800">{r.name}</p>
        <p className="text-xs text-gray-500">{r.email}</p>
      </div>
    )},
    { key: 'role', label: 'Função', render: r => (
      <select value={r.role} onChange={e => handleRoleChange(r, e.target.value)}
        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-200">
        <option value="MEMBER">Membro</option>
        <option value="LEADER">Pastor/Liderança</option>
        <option value="ADMIN">Administrador</option>
      </select>
    )},
    { key: 'createdAt', label: 'Cadastro', render: r => format(new Date(r.createdAt), 'dd/MM/yyyy') },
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
      <PageHeader title="Usuários" description="Gerencie todos os usuários e suas permissões" />
      <div className="mb-4 flex flex-col sm:flex-row gap-3 max-w-xl">
        <div className="flex-1">
          <Input placeholder="Buscar por nome ou e-mail..." icon={Search} value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="sm:w-48">
          <Select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            <option value="">Todas as funções</option>
            <option value="MEMBER">Membro</option>
            <option value="LEADER">Pastor/Liderança</option>
            <option value="ADMIN">Administrador</option>
          </Select>
        </div>
      </div>
      <DataTable columns={columns} data={items} loading={loading} emptyMessage="Nenhum usuário encontrado" />
    </div>
  );
};

export default AdminUsers;
