import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ChevronLeft } from 'lucide-react';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return toast.error('Informe seu e-mail');
    setSent(true);
    toast.success('Instruções enviadas para seu e-mail!');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="gradient-primary px-6 pt-12 pb-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
          <span className="text-3xl">🔐</span>
        </div>
        <h1 className="text-white font-bold text-xl">Recuperar Senha</h1>
      </div>
      <div className="flex-1 bg-white rounded-t-3xl -mt-4 px-6 pt-8">
        <Link to="/auth/login" className="flex items-center gap-1 text-primary-600 text-sm font-medium mb-6">
          <ChevronLeft size={16} /> Voltar
        </Link>
        {sent ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">📧</div>
            <h2 className="text-xl font-bold text-qmd-dark mb-2">E-mail enviado!</h2>
            <p className="text-gray-500 text-sm">Verifique sua caixa de entrada e siga as instruções.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-gray-500 text-sm mb-4">Informe seu e-mail cadastrado e enviaremos as instruções.</p>
            <Input label="E-mail" type="email" placeholder="seu@email.com" icon={Mail} value={email} onChange={e => setEmail(e.target.value)} />
            <Button type="submit" fullWidth size="lg">Enviar instruções</Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
