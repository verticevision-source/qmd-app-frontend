const Card = ({ children, className = '', onClick, gradient = false, padding = true }) => (
  <div
    onClick={onClick}
    className={`card ${padding ? 'p-4' : ''} ${onClick ? 'cursor-pointer active:scale-[0.98] transition-all hover:border-[#c9a84c]/40' : ''} ${className}`}
    style={gradient ? { background: 'linear-gradient(135deg, #1a1500 0%, #2a2000 100%)', border: '1px solid #c9a84c33' } : undefined}
  >
    {children}
  </div>
);

export default Card;
