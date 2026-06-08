import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Preencha todos os campos');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role !== 'ADMIN' && user.role !== 'LEADER') {
        toast.error('Acesso restrito à liderança e administração');
        return;
      }
      toast.success(`Bem-vindo, ${user.name.split(' ')[0]}!`);
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erro ao fazer login');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center gradient-dark p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 animate-fade-in">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="font-bold text-xl text-qmd-dark">Painel Administrativo</h1>
          <p className="text-gray-400 text-sm mt-1">Igreja QMD – Acesso restrito</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="E-mail" type="email" icon={Mail} placeholder="seu@email.com" value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
          <Input label="Senha" type="password" icon={Lock} placeholder="Sua senha" value={form.password}
            onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
          <Button type="submit" fullWidth size="lg" loading={loading}>Acessar painel</Button>
        </form>
        <div className="mt-6 p-4 bg-primary-50 rounded-xl text-xs text-gray-600 space-y-0.5">
          <p className="font-medium text-primary-700 mb-1">Contas de teste:</p>
          <p>Admin: admin@qmd.com / Admin@123</p>
          <p>Pastor: pastor@qmd.com / Pastor@123</p>
        </div>
        <Link to="/auth/login" className="block text-center text-primary-600 text-sm font-medium mt-4 hover:underline">
          ← Voltar ao app
        </Link>
      </div>
    </div>
  );
};

export default AdminLogin;
