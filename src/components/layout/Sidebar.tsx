import { Link, useLocation } from 'react-router-dom';
import { Home, ListChecks, Map, MessageSquare, Calendar, Gift, User, Paintbrush } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { name: 'Inicio', path: '/', icon: Home },
  { name: 'Solicitudes', path: '/solicitudes', icon: ListChecks },
  { name: 'Mapa', path: '/mapa', icon: Map },
  { name: 'Chat', path: '/chat', icon: MessageSquare },
  { name: 'Calendario', path: '/calendario', icon: Calendar },
  { name: 'Donaciones', path: '/donaciones', icon: Gift },
  { name: 'Perfil', path: '/perfil', icon: User },
  { name: 'Personalización', path: '/personalizacion', icon: Paintbrush },
];

export default function Sidebar() {
  const { sidebarBackgroundColor, textColor, accentColor } = useTheme();
  const location = useLocation();

  return (
    <div className="w-64 border-r border-gray-200 h-screen sticky top-0 p-4 flex flex-col" style={{ backgroundColor: sidebarBackgroundColor, color: textColor }}>
      <div className="flex items-center gap-2 mb-8 px-4">
        <img src="/src/assets/images/vecinos_unidos_logo_1782567196702.jpg" alt="Logo" className="w-8 h-8" />
        <h2 className="text-xl font-bold">Vecinos Unidos</h2>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-opacity-20' : 'hover:bg-opacity-10'
              }`}
              style={isActive ? { backgroundColor: accentColor, color: 'white' } : {}}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
