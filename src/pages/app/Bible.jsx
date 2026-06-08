import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, BookMarked } from 'lucide-react';
import { devotionalsAPI } from '../../services/api';

const G = '#c9a84c';
const T = '#f0ece0';
const M = '#6b6b6b';
const B = '#2a2a2a';

const BIBLE_BOOKS_OT = [
  'Gênesis','Êxodo','Levítico','Números','Deuteronômio','Josué','Juízes','Rute','1 Samuel','2 Samuel',
  '1 Reis','2 Reis','1 Crônicas','2 Crônicas','Esdras','Neemias','Ester','Jó','Salmos','Provérbios',
  'Eclesiastes','Cânticos','Isaías','Jeremias','Lamentações','Ezequiel','Daniel','Oséias','Joel',
  'Amós','Obadias','Jonas','Miquéias','Naum','Habacuque','Sofonias','Ageu','Zacarias','Malaquias',
];
const BIBLE_BOOKS_NT = [
  'Mateus','Marcos','Lucas','João','Atos','Romanos','1 Coríntios','2 Coríntios','Gálatas','Efésios',
  'Filipenses','Colossenses','1 Tessalonicenses','2 Tessalonicenses','1 Timóteo','2 Timóteo','Tito',
  'Filêmon','Hebreus','Tiago','1 Pedro','2 Pedro','1 João','2 João','3 João','Judas','Apocalipse',
];

const DEVOTIONAL_THEMES = [
  { id: 'Fé',        icon: '🙏' },
  { id: 'Ansiedade', icon: '💆' },
  { id: 'Família',   icon: '👨‍👩‍👧' },
  { id: 'Oração',    icon: '✝️' },
  { id: 'Propósito', icon: '🎯' },
  { id: 'Casamento', icon: '💍' },
  { id: 'Jovens',    icon: '🌟' },
];

const Bible = () => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('bible');
  const [devotionals, setDevotionals] = useState([]);

  useEffect(() => {
    if (activeTab === 'devotionals') {
      devotionalsAPI.getAll({ limit: 5 }).then(r => setDevotionals(r.data.data || [])).catch(() => {});
    }
  }, [activeTab]);

  const allBooks = [...BIBLE_BOOKS_OT, ...BIBLE_BOOKS_NT];
  const filtered = search ? allBooks.filter(b => b.toLowerCase().includes(search.toLowerCase())) : null;

  return (
    <div className="animate-fade-in" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6" style={{ background: '#111111', borderBottom: `1px solid ${B}` }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)` }}>
            <BookOpen size={20} style={{ color: G }} />
          </div>
          <div>
            <h1 className="font-bold text-lg" style={{ color: T }}>Bíblia & Estudos</h1>
            <p className="text-xs" style={{ color: M }}>Cresça espiritualmente</p>
          </div>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: M }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar livro ou tema..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm focus:outline-none transition-all"
            style={{ background: '#1a1a1a', border: `1px solid ${B}`, color: T }}
            onFocus={e => { e.target.style.borderColor = G; }}
            onBlur={e => { e.target.style.borderColor = B; }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10" style={{ background: '#0a0a0a', borderBottom: `1px solid ${B}` }}>
        <div className="flex px-4 max-w-md mx-auto">
          {[['bible', '📖 Bíblia'], ['devotionals', '🙏 Devocionais']].map(([tab, label]) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="flex-1 py-3 text-sm font-semibold transition-colors"
              style={{
                borderBottom: `2px solid ${activeTab === tab ? G : 'transparent'}`,
                color: activeTab === tab ? G : M,
              }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-5">
        {activeTab === 'bible' ? (
          <>
            {search && filtered ? (
              <div>
                <p className="text-xs mb-3" style={{ color: M }}>{filtered.length} resultado(s)</p>
                <div className="grid grid-cols-2 gap-2">
                  {filtered.map(book => (
                    <button key={book} className="p-3 rounded-xl text-left transition-all active:scale-95"
                      style={{ background: '#111111', border: `1px solid ${B}` }}>
                      <p className="font-medium text-sm" style={{ color: T }}>{book}</p>
                      <p className="text-xs" style={{ color: M }}>{BIBLE_BOOKS_OT.includes(book) ? 'Antigo Testamento' : 'Novo Testamento'}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {[['📜 Antigo Testamento', BIBLE_BOOKS_OT], ['✝️ Novo Testamento', BIBLE_BOOKS_NT]].map(([title, books]) => (
                  <div key={title}>
                    <h2 className="section-title">{title}</h2>
                    <div className="grid grid-cols-3 gap-2">
                      {books.map(book => (
                        <button key={book} className="p-2.5 rounded-xl text-left transition-all active:scale-95"
                          style={{ background: '#111111', border: `1px solid ${B}` }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = B; }}>
                          <p className="text-xs font-medium leading-tight" style={{ color: T }}>{book}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        ) : (
          <>
            <div>
              <h2 className="section-title">Temas</h2>
              <div className="grid grid-cols-4 gap-2">
                {DEVOTIONAL_THEMES.map(({ id, icon }) => (
                  <Link key={id} to={`/devotionals?theme=${id}`}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all active:scale-95"
                    style={{ background: '#111111', border: `1px solid ${B}` }}>
                    <span className="text-xl">{icon}</span>
                    <span className="text-xs font-medium" style={{ color: T }}>{id}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="section-title mb-0">Recentes</h2>
                <Link to="/devotionals" className="text-xs font-medium" style={{ color: G }}>Ver todos</Link>
              </div>
              <div className="space-y-3">
                {devotionals.map(d => (
                  <Link key={d.id} to={`/devotionals/${d.id}`}>
                    <div className="p-4 rounded-2xl transition-all active:scale-[0.98]"
                      style={{ background: '#111111', border: `1px solid ${B}` }}>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)` }}>
                          <BookMarked size={18} style={{ color: G }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm" style={{ color: T }}>{d.title}</p>
                          <p className="text-xs font-medium mt-0.5" style={{ color: G }}>{d.theme}</p>
                          <p className="text-xs mt-1 line-clamp-2" style={{ color: M }}>{d.content}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Bible;
