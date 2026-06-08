import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import PageHeader from '../../components/UI/PageHeader';
import Input, { Textarea } from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';

const FIELDS = [
  { key: 'churchName', label: 'Nome da Igreja' },
  { key: 'address', label: 'Endereço' },
  { key: 'phone', label: 'Telefone' },
  { key: 'email', label: 'E-mail de contato' },
  { key: 'serviceTimes', label: 'Horários de culto' },
  { key: 'socialInstagram', label: 'Instagram' },
  { key: 'aboutText', label: 'Sobre a igreja', textarea: true },
];

const AdminSettings = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminAPI.getSettings().then(r => {
      const map = {};
      (r.data.data || []).forEach(s => { map[s.key] = s.value; });
      setSettings(map);
    }).finally(() => setLoading(false));
  }, []);

  const handleChange = (key, value) => setSettings(p => ({ ...p, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminAPI.updateSettings(settings);
      toast.success('Configurações salvas!');
    } catch { toast.error('Erro ao salvar configurações'); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="admin-page"><p className="text-gray-400 text-sm">Carregando...</p></div>;

  return (
    <div className="admin-page">
      <PageHeader title="Configurações" description="Informações gerais da igreja exibidas no aplicativo" />
      <form onSubmit={handleSubmit} className="card max-w-2xl space-y-4">
        {FIELDS.map(f => f.textarea ? (
          <Textarea key={f.key} label={f.label} rows={4} value={settings[f.key] || ''} onChange={e => handleChange(f.key, e.target.value)} />
        ) : (
          <Input key={f.key} label={f.label} value={settings[f.key] || ''} onChange={e => handleChange(f.key, e.target.value)} />
        ))}
        <Button type="submit" icon={Save} loading={saving}>Salvar configurações</Button>
      </form>
    </div>
  );
};

export default AdminSettings;
