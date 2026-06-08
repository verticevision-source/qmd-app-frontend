import { X } from 'lucide-react';
import { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-2xl', full: 'max-w-full m-4' };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} rounded-t-3xl sm:rounded-2xl shadow-2xl animate-slide-up sm:animate-fade-in z-10 max-h-[90vh] overflow-y-auto`}
        style={{ background: '#111111', border: '1px solid #2a2a2a' }}>
        {title && (
          <div className="flex items-center justify-between p-5 sticky top-0 rounded-t-3xl sm:rounded-t-2xl"
            style={{ background: '#111111', borderBottom: '1px solid #2a2a2a' }}>
            <h3 className="font-bold text-lg" style={{ color: '#f0ece0' }}>{title}</h3>
            <button onClick={onClose} className="p-1 rounded-lg transition-colors"
              style={{ color: '#6b6b6b' }}
              onMouseEnter={e => e.currentTarget.style.background = '#1a1a1a'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <X size={20} />
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
