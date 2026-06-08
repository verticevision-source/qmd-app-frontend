import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import QMDLogo from '../../components/UI/QMDLogo';
import toast from 'react-hot-toast';

const Login = () => {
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
      toast.success(`Bem-vindo, ${user.name.split(' ')[0]}! 🙏`);
      if (user.role === 'ADMIN' || user.role === 'LEADER') navigate('/admin/dashboard');
      else navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-black relative overflow-hidden">
      {/* Subtle gold glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full opacity-[0.06] blur-3xl pointer-events-none"
        style={{ background: '#c9a84c' }} />

      <div className="w-full max-w-sm relative animate-fade-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <QMDLogo size={92} showText={false} />
          <h1 className="mt-4 font-black text-2xl tracking-[0.25em]" style={{ color: '#c9a84c' }}>QMD</h1>
          <p className="text-xs tracking-[0.2em] uppercase mt-1" style={{ color: '#6b6b6b' }}>Quero Mais de Deus</p>
        </div>

        {/* Form */}
        <div className="rounded-2xl p-6" style={{ background: '#111111', border: '1px solid #2a2a2a' }}>
          <h2 className="font-semibold text-lg mb-1" style={{ color: '#f0ece0' }}>Entrar</h2>
          <p className="text-xs mb-6" style={{ color: '#6b6b6b' }}>Bem-vindo(a) de volta à nossa família</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="E-mail" type="email" placeholder="seu@email.com" icon={Mail}
              value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            <Input label="Senha" type="password" placeholder="••••••••" icon={Lock}
              value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />

            <div className="flex justify-end">
              <Link to="/auth/forgot-password" className="text-xs transition-colors" style={{ color: '#c9a84c' }}>
                Esqueci minha senha
              </Link>
            </div>

            <Button type="submit" fullWidth loading={loading} size="lg">Entrar</Button>
          </form>

          <p className="text-center text-xs mt-5" style={{ color: '#6b6b6b' }}>
            Não tem conta?{' '}
            <Link to="/auth/register" className="font-semibold" style={{ color: '#c9a84c' }}>Cadastrar-se</Link>
          </p>
        </div>

        {/* Test accounts */}
        <div className="mt-4 p-4 rounded-xl" style={{ background: '#111111', border: '1px solid #2a2a2a' }}>
          <p className="text-xs font-medium mb-2 uppercase tracking-wide" style={{ color: '#6b6b6b' }}>Contas de teste</p>
          <p className="text-xs" style={{ color: '#4a4a4a' }}>admin@qmd.com · Admin@123</p>
          <p className="text-xs" style={{ color: '#4a4a4a' }}>pastor@qmd.com · Pastor@123</p>
          <p className="text-xs" style={{ color: '#4a4a4a' }}>membro@qmd.com · Membro@123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
