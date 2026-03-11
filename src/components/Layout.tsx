import React from 'react';
import { Sprout, Scan, MessageSquare, ShoppingCart, Landmark, Menu, X, LogIn, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
      active 
        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
        : 'text-emerald-600 hover:bg-emerald-50'
    }`}
  >
    {icon}
    <span className="font-semibold hidden md:inline">{label}</span>
  </button>
);

export const Layout: React.FC<{ children: React.ReactNode, activeTab: string, setActiveTab: (tab: string) => void }> = ({ children, activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [user, setUser] = React.useState(auth.currentUser);

  React.useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => signOut(auth);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Sprout className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold text-emerald-900 tracking-tight">KisanAI</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-2">
            <NavItem icon={<Scan size={20} />} label="Scanner" active={activeTab === 'scanner'} onClick={() => setActiveTab('scanner')} />
            <NavItem icon={<MessageSquare size={20} />} label="AI Assistant" active={activeTab === 'assistant'} onClick={() => setActiveTab('assistant')} />
            <NavItem icon={<ShoppingCart size={20} />} label="Market" active={activeTab === 'market'} onClick={() => setActiveTab('market')} />
            <NavItem icon={<Landmark size={20} />} label="Schemes" active={activeTab === 'schemes'} onClick={() => setActiveTab('schemes')} />
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-emerald-900">{user.displayName}</p>
                  <button onClick={handleLogout} className="text-[10px] text-emerald-500 hover:text-emerald-700 uppercase font-bold tracking-widest">Logout</button>
                </div>
                <img src={user.photoURL || ''} alt="User" className="w-10 h-10 rounded-full border-2 border-emerald-100" />
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 transition-colors"
              >
                <LogIn size={18} />
                <span className="font-bold">Login</span>
              </button>
            )}
            <button className="md:hidden text-emerald-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-emerald-100 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              <button onClick={() => { setActiveTab('scanner'); setIsMenuOpen(false); }} className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-emerald-50 text-emerald-900 font-semibold">
                <Scan size={20} /> <span>Scanner</span>
              </button>
              <button onClick={() => { setActiveTab('assistant'); setIsMenuOpen(false); }} className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-emerald-50 text-emerald-900 font-semibold">
                <MessageSquare size={20} /> <span>AI Assistant</span>
              </button>
              <button onClick={() => { setActiveTab('market'); setIsMenuOpen(false); }} className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-emerald-50 text-emerald-900 font-semibold">
                <ShoppingCart size={20} /> <span>Market</span>
              </button>
              <button onClick={() => { setActiveTab('schemes'); setIsMenuOpen(false); }} className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-emerald-50 text-emerald-900 font-semibold">
                <Landmark size={20} /> <span>Schemes</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-emerald-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Sprout className="text-white" size={20} />
              </div>
              <h2 className="text-lg font-bold text-emerald-900">KisanAI</h2>
            </div>
            <p className="text-emerald-600 text-sm leading-relaxed">
              Empowering farmers with intelligent AI solutions for better crop health and yields.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-emerald-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-emerald-600">
              <li><button onClick={() => setActiveTab('scanner')}>Crop Scanner</button></li>
              <li><button onClick={() => setActiveTab('assistant')}>AI Assistant</button></li>
              <li><button onClick={() => setActiveTab('market')}>Pesticide Shop</button></li>
              <li><button onClick={() => setActiveTab('schemes')}>Govt Schemes</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-emerald-900 mb-4">Support</h3>
            <p className="text-sm text-emerald-600">Contact us for any assistance or feedback.</p>
            <p className="text-sm font-bold text-emerald-800 mt-2">support@kisanai.com</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-emerald-50 text-center text-[10px] text-emerald-400 uppercase font-bold tracking-widest">
          © 2026 KisanAI • Made for Farmers
        </div>
      </footer>
    </div>
  );
};
