const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
    {Icon && (
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
        style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}>
        <Icon size={28} style={{ color: '#c9a84c' }} />
      </div>
    )}
    <h3 className="font-semibold mb-1" style={{ color: '#f0ece0' }}>{title}</h3>
    {description && <p className="text-sm mb-4" style={{ color: '#6b6b6b' }}>{description}</p>}
    {action}
  </div>
);

export default EmptyState;
