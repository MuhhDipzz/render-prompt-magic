export const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Large floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-glow-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Organic flowing shapes */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'hsl(var(--glow-primary))', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: 'hsl(var(--glow-secondary))', stopOpacity: 0.1 }} />
            </linearGradient>
          </defs>
          <path
            d="M 0,400 C 150,350 300,450 500,400 C 700,350 850,450 1000,400 L 1000,0 L 0,0 Z"
            fill="url(#grad1)"
            className="animate-float"
          />
          <path
            d="M 0,600 C 150,650 300,550 500,600 C 700,650 850,550 1000,600 L 1000,1000 L 0,1000 Z"
            fill="url(#grad1)"
            className="animate-float"
            style={{ animationDelay: '1.5s' }}
          />
        </svg>
      </div>

      {/* Glowing particles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary rounded-full animate-glow"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
            opacity: 0.3 + Math.random() * 0.3,
          }}
        />
      ))}
    </div>
  );
};
