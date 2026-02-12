import React from 'react';

export const SplashScreen: React.FC = () => {
  return (
    <div className="absolute inset-0 z-50 bg-background-dark flex flex-col items-center justify-center select-none">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(37,106,244,0.25)_0%,rgba(157,78,221,0.15)_40%,rgba(16,22,34,0)_70%)] pointer-events-none"></div>
      
      {/* Additional Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none opacity-40"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-accent-purple/20 rounded-full blur-[100px] pointer-events-none opacity-40"></div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center space-y-8 animate-float">
        <div className="relative group">
          {/* Logo Glow Behind */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent-purple rounded-full blur-2xl opacity-40 animate-pulse-slow"></div>
          
          {/* Logo Container */}
          <div className="relative bg-background-dark/80 backdrop-blur-sm border border-white/10 p-8 rounded-3xl shadow-2xl flex items-center justify-center">
            <svg className="text-primary drop-shadow-[0_0_15px_rgba(37,106,244,0.5)]" fill="none" height="84" viewBox="0 0 24 24" width="84" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C16.4183 22 20 18.4183 20 14C20 8 12 2 12 2C12 2 4 8 4 14C4 18.4183 7.58172 22 12 22Z" fill="url(#logoGradient)" stroke="white" strokeOpacity="0.2" strokeWidth="0.5"></path>
              <path d="M12 10V18" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              <path d="M9 12V16" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="2"></path>
              <path d="M15 12V16" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="2"></path>
              <path d="M6 13.5V14.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="2"></path>
              <path d="M18 13.5V14.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeWidth="2"></path>
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="logoGradient" x1="12" x2="12" y1="2" y2="22">
                  <stop stopColor="#256af4"></stop>
                  <stop offset="1" stopColor="#9D4EDD"></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Typography */}
        <div className="text-center space-y-2 mt-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400 drop-shadow-sm">
            Adora
          </h1>
          <p className="text-sm font-medium tracking-wide text-slate-400 uppercase opacity-90">
            Drop the meme. <span className="text-primary">Play the vibe.</span>
          </p>
        </div>
      </main>

      {/* Loading Indicator */}
      <div className="absolute bottom-12 flex flex-col items-center gap-3 opacity-60">
        <div className="flex space-x-1">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Loading Assets</span>
      </div>
    </div>
  );
};
