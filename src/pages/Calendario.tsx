import { useState, useEffect } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { useTheme } from '../context/ThemeContext';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, onSnapshot, query, where, orderBy, serverTimestamp } from 'firebase/firestore';
import { useFirebase } from '../context/FirebaseContext';

export default function Calendario() {
  const { textColor, accentColor } = useTheme();
  const { user } = useFirebase();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [eventos, setEventos] = useState<any[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '' });

  useEffect(() => {
    if (!date || !user) {
      setEventos([]);
      return;
    }
    const dateStr = date.toISOString().split('T')[0];
    const q = query(
      collection(db, 'eventos'),
      where('date', '==', dateStr),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setEventos(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, [date, user]);

  const handleAddEvent = async () => {
    if (newEvent.title && date) {
      await addDoc(collection(db, 'eventos'), {
        title: newEvent.title,
        date: date.toISOString().split('T')[0],
        createdAt: serverTimestamp(),
        userId: auth.currentUser?.uid,
        userEmail: auth.currentUser?.email
      });
      setNewEvent({ title: '' });
      setIsFormOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold" style={{ color: accentColor }}>Calendario vecinal</h1>
      <div className="p-6 rounded-xl border flex gap-6" style={{ backgroundColor: 'inherit', color: textColor }}>
        <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border shadow"
            style={{ color: textColor }}
        />
        <div className='flex-1'>
            <h3 className='font-bold mb-4' style={{ color: textColor }}>Eventos para {date?.toLocaleDateString()}</h3>
            <button 
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="mb-4 px-4 py-2 rounded text-white font-bold"
              style={{ backgroundColor: accentColor }}
            >
              {isFormOpen ? 'Cancelar' : 'Crear Evento'}
            </button>
            {isFormOpen && (
              <div className="mb-4 p-4 border rounded space-y-2">
                <input 
                  type="text"
                  placeholder="Título del evento"
                  className="w-full border p-2 rounded"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
                <button 
                  onClick={handleAddEvent}
                  className="px-4 py-2 rounded text-white font-bold"
                  style={{ backgroundColor: accentColor }}
                >
                  Guardar Evento
                </button>
              </div>
            )}
            {eventos.length === 0 ? (
              <p className='text-gray-500'>No hay eventos programados.</p>
            ) : (
              <ul className="space-y-2">
                {eventos.map(ev => (
                  <li key={ev.id} className="p-2 border rounded">
                    <p className="font-bold">{ev.title}</p>
                    <p className="text-sm text-gray-500">{ev.userEmail}</p>
                  </li>
                ))}
              </ul>
            )}
        </div>
      </div>
    </div>
  );
}
