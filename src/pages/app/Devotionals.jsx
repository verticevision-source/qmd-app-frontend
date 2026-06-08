import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, BookMarked } from 'lucide-react';
import Card from '../../components/UI/Card';
import EmptyState from '../../components/UI/EmptyState';
import { devotionalsAPI } from '../../services/api';

const Devotionals = () => {
  const [params] = useSearchParams();
  const theme = params.get('theme');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    devotionalsAPI.getAll({ limit: 30, ...(theme && { theme }) })
      .then(r => setItems(r.data.data || []))
      .finally(() => setLoading(false));
  }, [theme]);

  return (
    <div className="animate-fade-in">
      <div className="gradient-primary px-5 pt-12 pb-6 flex items-center gap-3">
        <Link to="/bible" className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
          <ChevronLeft size={18} className="text-white" />
        </Link>
        <div>
          <h1 className="text-white font-bold text-lg">Devocionais{theme ? ` · ${theme}` : ''}</h1>
          <p className="text-white/70 text-xs">Alimente sua alma diariamente</p>
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />)
        ) : items.length === 0 ? (
          <EmptyState icon={BookMarked} title="Nenhum devocional encontrado" description="Em breve novos conteúdos serão publicados" />
        ) : items.map(d => (
          <Link key={d.id} to={`/devotionals/${d.id}`}>
            <Card className="p-4 hover:shadow-md active:scale-[0.98] transition-all">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <BookMarked size={18} className="text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-qmd-dark">{d.title}</p>
                  <p className="text-xs text-primary-600 font-medium mt-0.5">{d.theme}</p>
                  <p className="text-gray-500 text-xs mt-1 line-clamp-2">{d.content}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Devotionals;
