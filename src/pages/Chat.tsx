import { useTheme } from '../context/ThemeContext';

export default function Chat() {
  const { textColor, accentColor } = useTheme();
  return (
    <div className="h-[80vh] flex border rounded-xl overflow-hidden" style={{ backgroundColor: 'inherit', color: textColor }}>
      <div className="w-1/3 border-r p-4">
        <h2 className="font-bold mb-4" style={{ color: accentColor }}>Conversaciones</h2>
        <div className="space-y-2">
          <div className="p-2 rounded" style={{ backgroundColor: accentColor + '20' }}>Vecino Juan</div>
          <div className="p-2 hover:bg-opacity-10 rounded">Vecina María</div>
        </div>
      </div>
      <div className="w-2/3 p-4 flex flex-col justify-end">
        <div className="text-gray-400 text-center">Selecciona una conversación</div>
      </div>
    </div>
  );
}
