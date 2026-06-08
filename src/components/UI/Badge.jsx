const colors = {
  purple: 'bg-[rgba(201,168,76,0.12)] text-[#c9a84c]',
  gold:   'bg-[rgba(201,168,76,0.12)] text-[#c9a84c]',
  green:  'bg-[rgba(34,197,94,0.12)]  text-[#4ade80]',
  yellow: 'bg-[rgba(245,158,11,0.15)] text-[#fbbf24]',
  red:    'bg-[rgba(239,68,68,0.15)]  text-[#f87171]',
  gray:   'bg-[rgba(255,255,255,0.06)] text-[#9ca3af]',
  blue:   'bg-[rgba(201,168,76,0.12)] text-[#c9a84c]',
};

const Badge = ({ children, color = 'gold', className = '' }) => (
  <span className={`badge ${colors[color] || colors.gold} ${className}`}>{children}</span>
);

export default Badge;
