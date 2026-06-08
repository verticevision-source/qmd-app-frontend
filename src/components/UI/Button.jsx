const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
  ghost: 'px-4 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95 inline-flex items-center justify-center gap-2',
  danger: 'px-4 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95 inline-flex items-center justify-center gap-2',
  gold: 'btn-primary',
};

const sizes = {
  sm: '!px-3 !py-2 !text-xs',
  md: '',
  lg: '!px-6 !py-4 !text-base',
  full: 'w-full',
};

const ghostStyle = { color: '#c9a84c' };
const dangerStyle = { background: 'rgba(220,38,38,0.15)', color: '#f87171', border: '1px solid rgba(220,38,38,0.3)' };

const Button = ({ children, variant = 'primary', size = 'md', fullWidth = false, loading = false, icon: Icon, className = '', style, ...props }) => (
  <button
    className={`${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    style={variant === 'ghost' ? ghostStyle : variant === 'danger' ? dangerStyle : style}
    disabled={loading || props.disabled}
    {...props}
  >
    {loading ? (
      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
    ) : Icon ? (
      <Icon size={16} />
    ) : null}
    {children}
  </button>
);

export default Button;
