import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, Car, Heart, Activity, BookOpen, User, Mail, Menu, X } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: '/', icon: Home },
    { name: 'Hogar', path: '/categoria/hogar', icon: Home },
    { name: 'Coche', path: '/categoria/coche', icon: Car },
    { name: 'Vida', path: '/categoria/vida', icon: Heart },
    { name: 'Salud', path: '/categoria/salud', icon: Activity },
    { name: 'Blog', path: '/blog', icon: BookOpen },
    { name: 'Sobre mí', path: '/sobre-mi', icon: User },
    { name: 'Contacto', path: '/contacto', icon: Mail },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans text-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold tracking-tight text-gray-900">SeguroGuía</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    isActive(link.path) ? 'text-blue-600' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 py-4 px-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-base font-medium ${
                  isActive(link.path) ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
                <span className="text-lg font-bold tracking-tight text-gray-900">SeguroGuía</span>
              </Link>
              <p className="text-gray-500 text-sm max-w-md">
                Tu portal de confianza para entender el mundo de los seguros en España. 
                Información real, útil y actualizada para ayudarte a proteger lo que más importa.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Categorías</h3>
              <ul className="space-y-2">
                <li><Link to="/categoria/hogar" className="text-sm text-gray-500 hover:text-blue-600">Seguros de Hogar</Link></li>
                <li><Link to="/categoria/coche" className="text-sm text-gray-500 hover:text-blue-600">Seguros de Coche</Link></li>
                <li><Link to="/categoria/vida" className="text-sm text-gray-500 hover:text-blue-600">Seguros de Vida</Link></li>
                <li><Link to="/categoria/salud" className="text-sm text-gray-500 hover:text-blue-600">Seguros de Salud</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/aviso-legal" className="text-sm text-gray-500 hover:text-blue-600">Aviso Legal</Link></li>
                <li><Link to="/politica-privacidad" className="text-sm text-gray-500 hover:text-blue-600">Política de Privacidad</Link></li>
                <li><Link to="/politica-cookies" className="text-sm text-gray-500 hover:text-blue-600">Política de Cookies</Link></li>
                <li><Link to="/contacto" className="text-sm text-gray-500 hover:text-blue-600">Contacto</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} SeguroGuía. Todos los derechos reservados. 
              Sitio web informativo sobre seguros en España.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
