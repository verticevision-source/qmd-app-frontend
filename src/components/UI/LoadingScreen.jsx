import QMDLogo from './QMDLogo';

const LoadingScreen = () => (
  <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: '#0a0a0a' }}>
    <div className="text-center">
      <QMDLogo size={72} showText={false} />
      <p className="font-black text-xl tracking-[0.25em] mt-4" style={{ color: '#c9a84c' }}>QMD</p>
      <p className="text-xs tracking-widest uppercase mt-1" style={{ color: '#6b6b6b' }}>Quero Mais de Deus</p>
      <div className="flex gap-1.5 justify-center mt-5">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-1.5 h-1.5 rounded-full animate-bounce"
            style={{ background: '#c9a84c', animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  </div>
);

export default LoadingScreen;
