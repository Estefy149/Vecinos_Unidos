import { useFirebase } from '../context/FirebaseContext';
import { useTheme } from '../context/ThemeContext';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

export default function Login() {
  const { signIn } = useFirebase();
  const { textColor, accentColor } = useTheme();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-screen bg-gradient-to-tr from-rose-400 via-orange-300 to-amber-200"
    >
      <div className="p-10 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl flex flex-col items-center space-y-6 max-w-sm w-full mx-4">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-600">
          Vecinos Unidos
        </h1>
        <p className="text-center" style={{ color: textColor }}>
          Conecta con tu comunidad y mejora tu entorno. Inicia sesión para continuar.
        </p>
        <Button 
          className="w-full text-white font-semibold py-6 rounded-xl transition-transform hover:scale-105"
          style={{ backgroundColor: accentColor }} 
          onClick={signIn}
        >
          Iniciar sesión con Google
        </Button>
      </div>
    </motion.div>
  );
}
