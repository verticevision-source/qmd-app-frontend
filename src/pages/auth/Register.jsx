import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, ChevronLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Preencha todos os campos obrigatórios');
    if (form.password.length < 6) return toast.error('Senha deve ter ao menos 6 caracteres');
    setLoading(true);
    try {
      await register(form);
      toast.success('Conta criada! Seja bem-vindo(a)! 🙏');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erro ao criar conta');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="gradient-primary px-6 pt-12 pb-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
          <span className="text-3xl">✝️</span>
        </div>
        <h1 className="text-white font-bold text-xl">Criar Conta</h1>
        <p className="text-white/70 text-sm mt-1">Junte-se à família QMD</p>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl -mt-4 px-6 pt-8 pb-8">
        <Link to="/auth/login" className="flex items-center gap-1 text-primary-600 text-sm font-medium mb-6 hover:opacity-80">
          <ChevronLeft size={16} /> Já tenho conta
        </Link>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nome completo *" placeholder="Seu nome" icon={User} value={form.name} onChange={set('name')} />
          <Input label="E-mail *" type="email" placeholder="seu@email.com" icon={Mail} value={form.email} onChange={set('email')} />
          <Input label="Senha *" type="password" placeholder="Mínimo 6 caracteres" icon={Lock} value={form.password} onChange={set('password')} />
          <Input label="Telefone/WhatsApp" type="tel" placeholder="(11) 99999-9999" icon={Phone} value={form.phone} onChange={set('phone')} />
          <Button type="submit" fullWidth loading={loading} size="lg">Criar minha conta</Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
