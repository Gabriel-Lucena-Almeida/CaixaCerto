import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { Logo } from './Logo';
import { LogOut, Settings } from 'lucide-react';

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/entrar', { replace: true });
  };

  return (
    <div className="app-container flex flex-col min-h-screen">
      <header className="header p-5 border-b border-gray-100 bg-white sticky top-0 z-10">
        <div className="logo">
          <Logo />
          <span className="logo-text hidden sm:block">CaixaCerto</span>
        </div>
        <span className="text-sm text-gray-500 hidden sm:block">
          Olá, {user?.firstName || 'Usuário'}
        </span>
      </header>

      <main className="page-container flex-1">
        <Outlet />
      </main>

      <footer className="footer border-t border-gray-100 bg-white py-3 px-5 flex items-center justify-center gap-4 text-sm">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-1 text-gray-500 hover:text-dark-700 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sair
        </button>
        <span aria-hidden="true" className="text-gray-400">·</span>
        <Link
          to="/configuracoes"
          className="flex items-center gap-1 text-primary-500 hover:text-primary-700 transition-colors"
        >
          <Settings className="w-4 h-4" /> Configurações
        </Link>
      </footer>
    </div>
  );
}