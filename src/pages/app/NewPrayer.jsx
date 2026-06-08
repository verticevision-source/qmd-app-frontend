import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Input, { Textarea } from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import { prayersAPI } from '../../services/api';
import toast from 'react-hot-toast';

const NewPrayer = () => {
  const [form, setForm] = useState({ title: '', description: '', isAnonymous: false, visibility: 'PUBLIC' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return toast.error('Preencha todos os campos');
    setLoading(true);
    try {
      await prayersAPI.create(form);
      toast.success('Pedido enviado! Estamos orando por você 🙏');
      navigate('/prayer');
    } catch { toast.error('Erro ao enviar pedido'); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-fade-in">
      <div className="gradient-primary px-5 pt-12 pb-6 flex items-center gap-3">
        <Link to="/prayer" className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
          <ChevronLeft size={18} className="text-white" />
        </Link>
        <h1 className="text-white font-bold text-lg">Novo Pedido de Oração</h1>
      </div>

      <form onSubmit={handleSubmit} className="px-5 py-6 space-y-4">
        <Input label="Título" placeholder="Ex: Oração pela minha família" value={form.title}
          onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
        <Textarea label="Descreva seu pedido" placeholder="Compartilhe o que está em seu coração..." rows={5}
          value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />

        <div className="card p-4 space-y-3">
          <p className="text-sm font-semibold text-qmd-dark">Configurações de privacidade</p>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="text-sm text-gray-700">Enviar como anônimo</p>
              <p className="text-xs text-gray-400">Seu nome não será exibido</p>
            </div>
            <input type="checkbox" checked={form.isAnonymous} onChange={e => setForm(p => ({ ...p, isAnonymous: e.target.checked }))}
              className="w-5 h-5 accent-primary-600" />
          </label>
          <div>
            <p className="text-sm text-gray-700 mb-2">Visibilidade</p>
            <div className="flex gap-2">
              {[['PUBLIC', 'Público'], ['PRIVATE', 'Privado (só liderança)']].map(([val, label]) => (
                <button key={val} type="button" onClick={() => setForm(p => ({ ...p, visibility: val }))}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border-2 transition-all ${form.visibility === val ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-500'}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button type="submit" fullWidth loading={loading} size="lg">Enviar pedido de oração</Button>
      </form>
    </div>
  );
};

export default NewPrayer;
