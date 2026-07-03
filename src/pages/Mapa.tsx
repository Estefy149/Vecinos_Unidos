import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTheme } from '../context/ThemeContext';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function Mapa() {
  const [barrio, setBarrio] = useState('centro');
  const [pais, setPais] = useState('');
  const [ciudad, setCiudad] = useState('');
  const { textColor, accentColor } = useTheme();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold" style={{ color: accentColor }}>Mapa comunitario</h1>
      <div className="flex flex-wrap gap-4">
        <input 
            type="text" 
            placeholder="País" 
            value={pais} 
            onChange={(e) => setPais(e.target.value)}
            className="border p-2 rounded-lg flex-1"
            style={{ backgroundColor: 'inherit', color: textColor }}
        />
        <input 
            type="text" 
            placeholder="Ciudad" 
            value={ciudad} 
            onChange={(e) => setCiudad(e.target.value)}
            className="border p-2 rounded-lg flex-1"
            style={{ backgroundColor: 'inherit', color: textColor }}
        />
        <Select onValueChange={setBarrio} defaultValue="centro">
            <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Selecciona tu barrio" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="centro">Centro</SelectItem>
                <SelectItem value="norte">Norte</SelectItem>
                <SelectItem value="sur">Sur</SelectItem>
            </SelectContent>
        </Select>
      </div>

      {hasValidKey ? (
        <div className="h-[500px] rounded-xl overflow-hidden border">
          <APIProvider apiKey={API_KEY} version="weekly">
          <Map
              defaultCenter={{lat: -34.60, lng: -58.38}}
              defaultZoom={13}
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{width: '100%', height: '100%'}}
          >
              <AdvancedMarker position={{lat: -34.60, lng: -58.38}}>
                  <Pin background="#4285F4" glyphColor="#fff" />
              </AdvancedMarker>
          </Map>
          </APIProvider>
        </div>
      ) : (
        <div className="h-[500px] flex items-center justify-center rounded-xl overflow-hidden border p-8 text-center" style={{ backgroundColor: 'inherit', color: textColor }}>
            <p>El mapa no pudo cargarse. Por favor, asegúrate de que la clave de API de Google Maps sea válida y tenga los permisos necesarios en la consola de Google Cloud.</p>
        </div>
      )}
    </div>
  );
}
