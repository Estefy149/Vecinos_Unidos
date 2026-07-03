import { useTheme } from '../context/ThemeContext';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Personalizacion() {
  const { setTheme } = useTheme();

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-bold">Personalización</h1>
      <Card>
        <CardHeader>
          <CardTitle>Temas predeterminados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button onClick={() => setTheme('pastel')} className="bg-pink-300 hover:bg-pink-400 text-pink-900">Pastel</Button>
            <Button onClick={() => setTheme('light')}>Claro</Button>
            <Button onClick={() => setTheme('dark')} className="bg-gray-800 hover:bg-gray-700">Oscuro</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
