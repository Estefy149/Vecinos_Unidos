import { useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { Button } from '@/components/ui/button';
import { useTheme } from '../context/ThemeContext';

export default function Perfil() {
  const { user, signIn, logout } = useFirebase();
  const [nombre, setNombre] = useState(user?.displayName || '');
  const [bio, setBio] = useState('');
  const { textColor, accentColor } = useTheme();

  if (!user) {
    return (
      <div className="space-y-6 max-w-2xl" style={{ color: textColor }}>
        <h1 className="text-3xl font-bold" style={{ color: accentColor }}>Perfil</h1>
        <p>Debes iniciar sesión para ver tu perfil.</p>
        <Button onClick={signIn} style={{ backgroundColor: accentColor }}>Iniciar sesión con Google</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold" style={{ color: accentColor }}>Mi Perfil</h1>
        <Button variant="destructive" onClick={logout}>Salir</Button>
      </div>
      <div className="p-6 rounded-xl border space-y-4" style={{ backgroundColor: 'inherit', color: textColor }}>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <p className="border p-2 w-full rounded bg-gray-100">{user.email}</p>
        </div>
        <div>
          <label className="block text-sm font-medium">Nombre</label>
          <input 
            className="border p-2 w-full rounded" 
            type="text" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Bio</label>
          <textarea 
            className="border p-2 w-full rounded" 
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>
        <Button style={{ backgroundColor: accentColor }}>Guardar cambios</Button>
      </div>
    </div>
  );
}
