import { useState, useEffect } from 'react';
import { Users, Heart, MessageCircle, Calendar, BookMarked, Play, TrendingUp, Star } from 'lucide-react';
import { adminAPI } from '../../services/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card p-5">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${color}`}>
      <Icon size={20} />
    </div>
    <p className="text-2xl font-bold text-qmd-dark">{value ?? '—'}</p>
    <p className="text-sm text-gray-400 mt-0.5">{label}</p>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => { adminAPI.getDashboard().then(r => setStats(r.data.data)).catch(() => {}); }, []);

  return (
    <div className="admin-page">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-qmd-dark">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Visão geral da Igreja QMD</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total de membros" value={stats?.totalMembers} color="bg-primary-100 text-primary-600" />
        <StatCard icon={Heart} label="Pedidos de oração" value={stats?.totalPrayers} color="bg-red-100 text-red-500" />
        <StatCard icon={MessageCircle} label="Aconselhamentos pendentes" value={stats?.pendingCounseling} color="bg-amber-100 text-amber-600" />
        <StatCard icon={Calendar} label="Eventos futuros" value={stats?.upcomingEvents} color="bg-green-100 text-green-600" />
        <StatCard icon={BookMarked} label="Devocionais publicados" value={stats?.totalDevotionals} color="bg-blue-100 text-blue-600" />
        <StatCard icon={Play} label="Cultos cadastrados" value={stats?.totalSermons} color="bg-purple-100 text-purple-600" />
        <StatCard icon={Star} label="Testemunhos pendentes" value={stats?.pendingTestimonies} color="bg-yellow-100 text-yellow-600" />
        <StatCard icon={TrendingUp} label="Novos membros (30 dias)" value={stats?.recentMembers} color="bg-pink-100 text-pink-600" />
      </div>

      <div className="card p-6">
        <h2 className="font-bold text-qmd-dark mb-2">Bem-vindo ao Painel QMD App 🙏</h2>
        <p className="text-sm text-gray-500 leading-relaxed">
          Use o menu lateral para gerenciar membros, conteúdos espirituais, pedidos de oração, testemunhos,
          aconselhamentos, eventos, avisos e mensagens da igreja. Este painel foi criado para fortalecer
          a comunicação entre a liderança e a comunidade QMD.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
