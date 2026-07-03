/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Solicitudes from './pages/Solicitudes';
import Mapa from './pages/Mapa';
import Chat from './pages/Chat';
import Calendario from './pages/Calendario';
import Donaciones from './pages/Donaciones';
import Perfil from './pages/Perfil';
import Personalizacion from './pages/Personalizacion';
import Login from './pages/Login';
import { useFirebase } from './context/FirebaseContext';

export default function App() {
  const { user, loading } = useFirebase();

  if (loading) return null;

  return (
    <BrowserRouter>
      {user ? (
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solicitudes" element={<Solicitudes />} />
            <Route path="/mapa" element={<Mapa />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/calendario" element={<Calendario />} />
            <Route path="/donaciones" element={<Donaciones />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/personalizacion" element={<Personalizacion />} />
          </Routes>
        </Layout>
      ) : (
        <Login />
      )}
    </BrowserRouter>
  );
}
