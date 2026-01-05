import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';

const MarketingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background Decor (Cerculețele colorate) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/50 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/50 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-10 py-8">
        <div className="text-3xl font-black tracking-tighter text-blue-600">FLASHWORK</div>
        <button onClick={() => navigate('/login')} className="text-lg font-bold text-slate-600 hover:text-blue-600 transition">Log In</button>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 text-center">
        <div className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
          🚀 Platforma nr. 1 de Joburi Rapide
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
          Găsește de lucru <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            în 60 de secunde.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mb-12 font-medium leading-relaxed">
          Ești gata să câștigi bani sau să găsești ajutor instant? 
          Alege-ți rolul și începe aventura FlashWork chiar azi.
        </p>

        {/* Butoanele mari pe mijloc */}
        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
          <Button 
            onClick={() => navigate('/register?role=WORKER')} 
            variant="primary" 
            className="flex-1 text-2xl h-20"
          >
            Sunt Muncitor 👷‍♂️
          </Button>
          <Button 
            onClick={() => navigate('/register?role=EMPLOYER')} 
            variant="secondary" 
            className="flex-1 text-2xl h-20"
          >
            Sunt Angajator 🏢
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-50 grayscale">
          <span className="font-bold text-xl italic text-slate-700">Trusted by 5000+ Users</span>
          <span className="font-bold text-xl italic text-slate-700">Secure Payments</span>
          <span className="font-bold text-xl italic text-slate-700">24/7 Support</span>
        </div>
      </main>

      {/* Footer Minimalist */}
      <footer className="relative z-10 p-10 text-center text-slate-400 font-medium">
        &copy; 2025 FlashWork România • Made with Love
      </footer>
    </div>
  );
};

export default MarketingPage;