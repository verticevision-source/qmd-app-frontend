import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, BookOpen } from 'lucide-react';
import Badge from '../../components/UI/Badge';
import { sermonsAPI } from '../../services/api';
import { format } from 'date-fns';

const SermonDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => { sermonsAPI.getById(id).then(r => setItem(r.data.data)); }, [id]);

  if (!item) return <div className="p-6"><div className="h-60 bg-gray-100 rounded-2xl animate-pulse" /></div>;

  const embedUrl = item.videoUrl?.includes('watch?v=')
    ? item.videoUrl.replace('watch?v=', 'embed/')
    : item.videoUrl;

  return (
    <div className="animate-fade-in pb-6">
      <div className="relative bg-black aspect-video">
        {embedUrl ? (
          <iframe src={embedUrl} className="w-full h-full" allowFullScreen title={item.title} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/50 text-sm">Vídeo indisponível</div>
        )}
        <Link to="/sermons" className="absolute top-3 left-3 w-9 h-9 bg-black/40 rounded-full flex items-center justify-center">
          <ChevronLeft size={18} className="text-white" />
        </Link>
      </div>

      <div className="px-5 py-5 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {item.category && <Badge color="purple">{item.category.name}</Badge>}
            {item.isLive && <Badge color="red">🔴 Ao vivo</Badge>}
          </div>
          <h1 className="font-bold text-xl text-qmd-dark">{item.title}</h1>
          <p className="text-gray-500 text-sm mt-1">{item.preacher} • {format(new Date(item.publishedAt), 'dd/MM/yyyy')} {item.duration && `• ${item.duration}`}</p>
        </div>

        {item.description && (
          <div className="card p-4">
            <p className="text-sm font-semibold text-qmd-dark mb-2">Sobre a mensagem</p>
            <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
          </div>
        )}

        {item.verses && (
          <div className="bg-primary-50 rounded-2xl p-4 border-l-4 border-primary-500">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen size={14} className="text-primary-600" />
              <p className="text-xs font-semibold text-primary-700">Versículos usados</p>
            </div>
            <p className="text-sm text-gray-700">{item.verses}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SermonDetail;
