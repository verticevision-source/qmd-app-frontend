import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, BookMarked } from 'lucide-react';
import { devotionalsAPI } from '../../services/api';
import Badge from '../../components/UI/Badge';

const DevotionalDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => { devotionalsAPI.getById(id).then(r => setItem(r.data.data)); }, [id]);

  if (!item) return <div className="p-6"><div className="h-40 bg-gray-100 rounded-2xl animate-pulse" /></div>;

  return (
    <div className="animate-fade-in">
      <div className="gradient-primary px-5 pt-12 pb-8">
        <Link to="/bible" className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center mb-4">
          <ChevronLeft size={18} className="text-white" />
        </Link>
        <Badge color="purple" className="!bg-white/20 !text-white mb-2">{item.theme}</Badge>
        <h1 className="text-white font-bold text-xl">{item.title}</h1>
        {item.authorName && <p className="text-white/70 text-xs mt-1">Por {item.authorName}</p>}
      </div>

      <div className="px-5 py-6 space-y-4">
        {item.verseRef && (
          <div className="bg-primary-50 rounded-2xl p-4 border-l-4 border-primary-500">
            <div className="flex items-center gap-2 mb-1">
              <BookMarked size={14} className="text-primary-600" />
              <p className="text-xs font-semibold text-primary-700">{item.verseRef}</p>
            </div>
            <p className="text-sm text-gray-700 italic">"{item.verseText}"</p>
          </div>
        )}
        <div className="prose prose-sm max-w-none">
          {item.content.split('\n').map((p, i) => p.trim() && <p key={i} className="text-gray-700 text-sm leading-relaxed mb-3">{p}</p>)}
        </div>
      </div>
    </div>
  );
};

export default DevotionalDetail;
