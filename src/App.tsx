import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SchoolProvider } from './context/SchoolContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Comunicados } from './pages/Comunicados';
import { Directorio } from './pages/Directorio';
import { Configuracion } from './pages/Configuracion';
import { Calendario } from './pages/Calendario';
import { Seguimiento } from './pages/Seguimiento';
import { Observador } from './pages/Observador';
import { Financiero } from './pages/Financiero';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <SchoolProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="comunicados" element={<Comunicados />} />
            <Route path="seguimiento" element={<Seguimiento />} />
            <Route path="observador" element={<Observador />} />
            <Route path="financiero" element={<Financiero />} />
            <Route path="directorio" element={<Directorio />} />
            <Route path="calendario" element={<Calendario />} />
            <Route path="configuracion" element={<Configuracion />} />
          </Route>
        </Routes>
      </Router>
      <Toaster />
    </SchoolProvider>
  );
}

export default App;
