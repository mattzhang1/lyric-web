const App = () => {
  return (
    <div className="bg-[#050507] font-['Space_Grotesk'] text-white selection:bg-[#194ce6]/30 min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050507]/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg className="w-full h-full text-white" fill="none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3"></circle>
                <rect fill="currentColor" height="60" width="3" x="48.5" y="20"></rect>
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-[0.25em] uppercase whitespace-nowrap" style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.2)' }}>
              Lyric
            </h2>
          </div>
          
          <nav className="hidden md:flex items-center gap-12">
            {['Brands', 'Technology', 'Philosophy'].map((item) => (
              <a key={item} href="#" className="text-[10px] uppercase tracking-[0.3em] font-semibold text-white/50 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button className="group flex items-center justify-center rounded border border-white/10 hover:border-[#194ce6] hover:bg-[#194ce6]/5 h-10 px-8 text-[10px] font-bold uppercase tracking-[0.2em] transition-all">
              Inquire
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center">
          {/* Hero Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 brightness-[1.15] contrast-[1.1]" 
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(5, 5, 7, 0.9) 0%, rgba(5, 5, 7, 0.4) 40%, rgba(5, 5, 7, 0.4) 60%, rgba(5, 5, 7, 0.9) 100%), 
                                linear-gradient(to right, rgba(5, 5, 7, 0.9) 0%, rgba(5, 5, 7, 0.1) 50%, rgba(5, 5, 7, 0.9) 100%), 
                                url("https://lh3.googleusercontent.com/aida-public/AB6AXuA5u0LL1Jdr40VVwANg3Ts68WPUDOP0dwA6lMPu2LGP2R-mHnhAcE11eyw94_Bni3Z6Kdtaz8xJpwpR4Rt3ISu2reLN45aY0JVBAzHYAa-QTcIgi_raiGw_XG1XK19qWS1i2ZkpaBfTr3ubJ7NuIzRaD0ufGlYu6G557YenznfON_ByrPOkQvlXfYqk0v-3fISDmbV251H7OY6_RHWzvyjc7fs7ryxA6jBni_9tmRpKT07QQFLl5GqJ8VweBVRIkMPBsBvuKY0e5GV2")`
            }}
          />
          
          {/* Overlays */}
          <div className="absolute inset-0 pointer-events-none opacity-60" style={{ background: 'radial-gradient(circle at 70% 50%, rgba(25, 76, 230, 0.15) 0%, transparent 60%), radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)' }} />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,5,7,0.7)_100%)]" />
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />

          {/* Content */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center">
            <div className="flex flex-col items-center">
              <h1 className="text-4xl md:text-7xl font-black leading-[1.2] tracking-[0.12em] uppercase max-w-5xl">
                The Future of Retail <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#194ce6] to-blue-400" style={{ textShadow: '0 0 40px rgba(25, 76, 230, 0.4)' }}>
                  Is Autonomous
                </span>
              </h1>
              
              <div className="mt-16">
                <span className="font-mono text-blue-100 text-[12px] md:text-sm tracking-[1.2em] uppercase font-bold" style={{ textShadow: '0 0 10px rgba(186, 204, 255, 0.6)' }}>
                  Coming Soon
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};