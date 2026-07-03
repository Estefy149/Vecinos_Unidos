import Sidebar from './Sidebar';
import { useTheme } from '../../context/ThemeContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { backgroundColor, textColor } = useTheme();
  return (
    <div className={`flex min-h-screen ${backgroundColor === '#1f2937' ? 'dark' : ''}`} style={{ backgroundColor, color: textColor }}>
      <Sidebar />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
