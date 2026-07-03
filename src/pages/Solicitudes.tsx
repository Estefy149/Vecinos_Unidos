import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { db, auth } from '../lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firebaseUtils';

const OfrecerAyudaForm = ({ solicitudId }: { solicitudId: string }) => {
  const { textColor, accentColor } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [offer, setOffer] = useState({ name: '', message: '' });

  const handleSubmit = async () => {
    if (offer.name && offer.message) {
      try {
        await addDoc(collection(db, `solicitudes/${solicitudId}/offers`), {
          ...offer,
          createdAt: serverTimestamp()
        });
        setOffer({ name: '', message: '' });
        setIsOpen(false);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `solicitudes/${solicitudId}/offers`);
      }
    }
  };

  if (!isOpen) return <Button style={{ backgroundColor: accentColor }} onClick={() => setIsOpen(true)}>Ofrecer ayuda</Button>;

  return (
    <Card className="p-4 space-y-2 mt-2" style={{ backgroundColor: 'inherit', color: textColor }}>
      <input type="text" placeholder="Tu nombre" className="w-full border p-2 rounded" style={{ backgroundColor: 'inherit', color: textColor }} value={offer.name} onChange={(e) => setOffer({...offer, name: e.target.value})} />
      <textarea placeholder="Mensaje" className="w-full border p-2 rounded" style={{ backgroundColor: 'inherit', color: textColor }} value={offer.message} onChange={(e) => setOffer({...offer, message: e.target.value})} />
      <div className='flex gap-2'>
        <Button style={{ backgroundColor: accentColor }} onClick={handleSubmit}>Enviar oferta</Button>
        <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancelar</Button>
      </div>
    </Card>
  );
};

export default function Solicitudes() {
  const { textColor, accentColor } = useTheme();
  const [solicitudes, setSolicitudes] = useState<any[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newSolicitud, setNewSolicitud] = useState({ title: '', calle: '', desc: '', expirationDate: '' });

  useEffect(() => {
    const q = query(collection(db, 'solicitudes'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setSolicitudes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'solicitudes');
    });
    return unsubscribe;
  }, []);

  const handleAddSolicitud = async () => {
    console.log('Solicitud to add:', newSolicitud);
    console.log('Current user:', auth.currentUser?.uid);
    if (newSolicitud.title && newSolicitud.calle && newSolicitud.desc && newSolicitud.expirationDate) {
      try {
        await addDoc(collection(db, 'solicitudes'), {
          ...newSolicitud,
          userId: auth.currentUser?.uid,
          userEmail: auth.currentUser?.email,
          createdAt: serverTimestamp()
        });
        console.log('Successfully added solicitud');
        setNewSolicitud({ title: '', calle: '', desc: '', expirationDate: '' });
        setIsFormOpen(false);
      } catch (error) {
        console.error('Error adding solicitud:', error);
        handleFirestoreError(error, OperationType.CREATE, 'solicitudes');
      }
    } else {
        console.warn('Missing fields', newSolicitud);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold" style={{ color: accentColor }}>Solicitudes de ayuda</h1>
        <Button style={{ backgroundColor: accentColor }} onClick={() => setIsFormOpen(!isFormOpen)}>
          {isFormOpen ? 'Cancelar' : 'Nueva solicitud'}
        </Button>
      </div>

      {isFormOpen && (
        <Card className="p-6 space-y-4" style={{ backgroundColor: 'inherit', color: textColor }}>
          <h2 className="text-xl font-bold">Nueva Solicitud</h2>
          <input 
            type="text" 
            placeholder="Título" 
            className="w-full border p-2 rounded" 
            style={{ backgroundColor: 'inherit', color: textColor }}
            value={newSolicitud.title}
            onChange={(e) => setNewSolicitud({...newSolicitud, title: e.target.value})}
          />
          <input 
            type="text" 
            placeholder="Dirección (calle)" 
            className="w-full border p-2 rounded" 
            style={{ backgroundColor: 'inherit', color: textColor }}
            value={newSolicitud.calle}
            onChange={(e) => setNewSolicitud({...newSolicitud, calle: e.target.value})}
          />
          <textarea 
            placeholder="Descripción" 
            className="w-full border p-2 rounded" 
            style={{ backgroundColor: 'inherit', color: textColor }}
            value={newSolicitud.desc}
            onChange={(e) => setNewSolicitud({...newSolicitud, desc: e.target.value})}
          />
          <input 
            type="date" 
            className="w-full border p-2 rounded" 
            style={{ backgroundColor: 'inherit', color: textColor }}
            value={newSolicitud.expirationDate}
            onChange={(e) => setNewSolicitud({...newSolicitud, expirationDate: e.target.value})}
          />
          <button 
            type="button"
            className="px-4 py-2 rounded text-white font-bold"
            style={{ backgroundColor: accentColor }} 
            onClick={handleAddSolicitud}
          >
            Guardar
          </button>
        </Card>
      )}

      <Accordion type="single" className="w-full space-y-4">
        {solicitudes.map((sol) => (
          <AccordionItem key={sol.id} value={`sol-${sol.id}`} className="border rounded-xl px-4" style={{ backgroundColor: 'inherit' }}>
            <AccordionTrigger className="hover:no-underline">
              <div className="text-left">
                <h3 className="font-bold" style={{ color: textColor }}>{sol.title}</h3>
                <p className="text-sm text-gray-500">
                  {sol.calle} | {sol.userEmail} | Expira: {sol.expirationDate}
                </p>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p className="pb-4" style={{ color: textColor }}>{sol.desc}</p>
              <OfrecerAyudaForm solicitudId={sol.id} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
