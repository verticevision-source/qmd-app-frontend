const QMDLogo = ({ size = 80, showText = true, className = '' }) => (
  <div className={`flex flex-col items-center gap-2 ${className}`}>
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="49" fill="#0a0a0a" />

      {/* Cross — upper half */}
      <rect x="47" y="10" width="6" height="36" rx="2" fill="white" />
      <rect x="30" y="22" width="40" height="6" rx="2" fill="white" />

      {/* Head */}
      <circle cx="50" cy="60" r="5" fill="white" />

      {/* Body */}
      <rect x="47" y="66" width="6" height="12" rx="3" fill="white" />

      {/* Left arm raised */}
      <line x1="47" y1="69" x2="32" y2="55" stroke="white" strokeWidth="5" strokeLinecap="round" />

      {/* Right arm raised */}
      <line x1="53" y1="69" x2="68" y2="55" stroke="white" strokeWidth="5" strokeLinecap="round" />

      {/* Legs */}
      <line x1="50" y1="78" x2="44" y2="90" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="50" y1="78" x2="56" y2="90" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
    {showText && (
      <span style={{ fontSize: size * 0.2, letterSpacing: '0.2em' }} className="font-black text-white">
        QMD
      </span>
    )}
  </div>
);

export default QMDLogo;
