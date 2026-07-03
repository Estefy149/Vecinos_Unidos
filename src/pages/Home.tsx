import { useTheme } from '../context/ThemeContext';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Home() {
  const { textColor, accentColor } = useTheme();

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-8 border-b pb-6" style={{ borderColor: accentColor }}>
        <h1 className="text-4xl font-extrabold tracking-tight" style={{ color: accentColor }}>Bienvenido a Vecinos Unidos</h1>
        <p className="mt-2 text-lg" style={{ color: textColor }}>Conectando comunidades, un acto de ayuda a la vez.</p>
      </header>
      
      <section>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold" style={{ color: textColor }}>Solicitudes destacadas</h2>
            <button className="text-white px-5 py-2.5 rounded-xl font-medium transition-colors" style={{ backgroundColor: accentColor }}>
                Crear solicitud
            </button>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle style={{ color: accentColor }}>Ayuda con compras</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4" style={{ color: textColor }}>Hola, necesito ayuda para traer el supermercado este jueves.</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium px-2 py-1 rounded" style={{ color: accentColor, backgroundColor: accentColor + '20' }}>Prioridad: Alta</span>
                <span className="text-gray-500">Barrio Centro</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle style={{ color: accentColor }}>Ayuda con mascotas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4" style={{ color: textColor }}>Busco alguien que pueda pasear a mi perro el fin de semana.</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium px-2 py-1 rounded" style={{ color: accentColor, backgroundColor: accentColor + '20' }}>Prioridad: Media</span>
                <span className="text-gray-500">Barrio Norte</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
