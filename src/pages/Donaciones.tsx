import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from '../context/ThemeContext';

export default function Donaciones() {
  const { textColor, accentColor } = useTheme();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold" style={{ color: accentColor }}>Donaciones comunitarias</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} style={{ backgroundColor: 'inherit', color: textColor }}>
            <CardContent className="p-4">
              <div className="h-40 bg-gray-200 mb-4 rounded"></div>
              <h3 className="font-bold" style={{ color: accentColor }}>Artículo {i}</h3>
              <p className="text-sm" style={{ color: textColor }}>Descripción breve del objeto a donar.</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
