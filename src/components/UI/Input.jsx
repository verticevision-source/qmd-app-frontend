import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ label, error, icon: Icon, type = 'text', className = '', ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <div className={`w-full ${className}`}>
      {label && <label className="label">{label}</label>}
      <div className="relative">
        {Icon && <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />}
        <input
          type={inputType}
          className={`input-field ${Icon ? 'pl-9' : ''} ${isPassword ? 'pr-10' : ''} ${error ? 'border-red-400 focus:ring-red-300' : ''}`}
          {...props}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

export const Textarea = ({ label, error, className = '', ...props }) => (
  <div className={`w-full ${className}`}>
    {label && <label className="label">{label}</label>}
    <textarea
      className={`input-field resize-none ${error ? 'border-red-400' : ''}`}
      rows={4}
      {...props}
    />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export const Select = ({ label, error, children, className = '', ...props }) => (
  <div className={`w-full ${className}`}>
    {label && <label className="label">{label}</label>}
    <select className={`input-field cursor-pointer ${error ? 'border-red-400' : ''}`} {...props}>
      {children}
    </select>
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export default Input;
