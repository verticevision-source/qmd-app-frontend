import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, Calendar, Mail, ChevronRight, LogOut, Edit2, BookOpen, Heart, Play, Lock, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import { usersAPI, authAPI } from '../../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import toast from 'react-hot-toast';

const G = '#c9a84c';
const T = '#f0ece0';
const M = '#6b6b6b';
const B = '#2a2a2a';

const StatCard = ({ icon: Icon, iconColor, label, value }) => (
  <div className="p-4 rounded-2xl text-center" style={{ background: '#111111', border: `1px solid ${B}` }}>
    <Icon size={20} className="mx-auto mb-1" style={{ color: iconColor }} />
    <p className="text-lg font-bold" style={{ color: T }}>{value}</p>
    <p className="text-xs" style={{ color: M }}>{label}</p>
  </div>
);

const MenuRow = ({ icon: Icon, label, onClick, danger = false }) => (
  <button onClick={onClick}
    className="w-full flex items-center gap-3 p-3 rounded-xl transition-colors"
    style={{ color: danger ? '#f87171' : T }}
    onMouseEnter={e => { e.currentTarget.style.background = danger ? 'rgba(239,68,68,0.08)' : '#1a1a1a'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
    <Icon size={17} />
    <span className="flex-1 text-left text-sm font-medium">{label}</span>
    {!danger && <ChevronRight size={16} style={{ color: M }} />}
  </button>
);

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [pwdOpen, setPwdOpen] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', bio: user?.profile?.bio || '' });
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '' });
  const [saving, setSaving] = useState(false);

  const roleLabels = { ADMIN: 'Administrador', LEADER: 'Liderança / Pastor', MEMBER: 'Membro' };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const r = await usersAPI.updateProfile(user.id, form);
      updateUser(r.data.data);
      toast.success('Perfil atualizado!');
      setEditOpen(false);
    } catch { toast.error('Erro ao atualizar perfil'); }
    finally { setSaving(false); }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (pwdForm.newPassword.length < 6) return toast.error('Nova senha deve ter ao menos 6 caracteres');
    setSaving(true);
    try {
      await authAPI.updatePassword(pwdForm);
      toast.success('Senha alterada com sucesso!');
      setPwdOpen(false);
      setPwdForm({ currentPassword: '', newPassword: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Erro ao alterar senha'); }
    finally { setSaving(false); }
  };

  return (
    <div className="animate-fade-in pb-6" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-12 text-center" style={{ background: '#111111', borderBottom: `1px solid ${B}` }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)', border: '3px solid rgba(201,168,76,0.3)' }}>
          <span className="text-3xl font-bold" style={{ color: '#0a0a0a' }}>{user?.name?.[0]?.toUpperCase()}</span>
        </div>
        <h1 className="font-bold text-lg" style={{ color: T }}>{user?.name}</h1>
        <p className="text-sm mt-0.5" style={{ color: M }}>{user?.email}</p>
        <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full font-medium"
          style={{ background: 'rgba(201,168,76,0.12)', color: G, border: `1px solid rgba(201,168,76,0.2)` }}>
          {roleLabels[user?.role]}
        </span>
      </div>

      <div className="px-4 -mt-6 space-y-4">
        {/* Personal data */}
        <div className="p-4 rounded-2xl" style={{ background: '#111111', border: `1px solid ${B}` }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold" style={{ color: T }}>Dados Pessoais</p>
            <button onClick={() => setEditOpen(true)}
              className="text-xs font-medium flex items-center gap-1" style={{ color: G }}>
              <Edit2 size={12} /> Editar
            </button>
          </div>
          <div className="space-y-3">
            {[
              { icon: Mail, value: user?.email },
              { icon: Phone, value: user?.phone || 'Não informado' },
              { icon: Calendar, value: `Membro desde ${user?.memberSince ? format(new Date(user.memberSince), "MMMM 'de' yyyy", { locale: ptBR }) : '—'}` },
            ].map(({ icon: Icon, value }, i) => (
              <div key={i} className="flex items-center gap-3">
                <Icon size={15} style={{ color: M }} />
                <p className="text-sm" style={{ color: T }}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Spiritual history */}
        <div>
          <p className="text-sm font-bold mb-2 px-1" style={{ color: T }}>Histórico Espiritual</p>
          <div className="grid grid-cols-2 gap-3">
            <StatCard icon={BookOpen} iconColor={G}        label="Devocionais feitos"  value={0} />
            <StatCard icon={Heart}    iconColor="#f87171"   label="Pedidos enviados"    value={0} />
            <StatCard icon={Play}     iconColor="#f59e0b"   label="Cultos assistidos"   value={0} />
            <StatCard icon={BookOpen} iconColor="#4ade80"   label="Leituras concluídas" value={0} />
          </div>
        </div>

        {/* Menu */}
        <div className="rounded-2xl p-2" style={{ background: '#111111', border: `1px solid ${B}` }}>
          <MenuRow icon={Lock}   label="Alterar senha"           onClick={() => setPwdOpen(true)} />
          {(user?.role === 'ADMIN' || user?.role === 'LEADER') && (
            <MenuRow icon={Shield} label="Painel Administrativo" onClick={() => navigate('/admin/dashboard')} />
          )}
          <MenuRow icon={LogOut} label="Sair da conta"           onClick={() => { logout(); navigate('/auth/login'); }} danger />
        </div>

        <p className="text-center text-xs" style={{ color: '#2a2a2a' }}>QMD App v1.0 • Igreja QMD – Quero Mais de Deus</p>
      </div>

      <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Editar Perfil">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Nome"             icon={User}  value={form.name}  onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
          <Input label="Telefone/WhatsApp" icon={Phone} value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
          <Input label="Bio" placeholder="Conte um pouco sobre você" value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} />
          <Button type="submit" fullWidth loading={saving}>Salvar alterações</Button>
        </form>
      </Modal>

      <Modal isOpen={pwdOpen} onClose={() => setPwdOpen(false)} title="Alterar Senha">
        <form onSubmit={handlePassword} className="space-y-4">
          <Input label="Senha atual" type="password" value={pwdForm.currentPassword} onChange={e => setPwdForm(p => ({ ...p, currentPassword: e.target.value }))} />
          <Input label="Nova senha"  type="password" value={pwdForm.newPassword}     onChange={e => setPwdForm(p => ({ ...p, newPassword: e.target.value }))} />
          <Button type="submit" fullWidth loading={saving}>Alterar senha</Button>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
