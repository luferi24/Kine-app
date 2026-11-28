import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './lib/app';
import { Layout, MenuPage } from './components/Layout';
import { Home } from './pages/Home';
import { MateriaList, TopicPage } from './pages/Materia';
import { EjerciciosList, ExercisePage } from './pages/Ejercicios';
import { PautaPage } from './pages/Pauta';
import { RuidosPage, SoundPage } from './pages/Ruidos';
import { EstudioPage } from './pages/Estudio';
import { BibliotecaPage, RemoteItemPage } from './pages/Biblioteca';
import { SearchPage } from './pages/Search';
import { FavoritosPage, NotasPage } from './pages/Personal';
import { AjustesPage, SetupPage } from './pages/Ajustes';

// El visor 3D (three.js) se carga solo al abrir la sección.
const ModelosList = lazy(() => import('./pages/Modelos').then((m) => ({ default: m.ModelosList })));
const ModelPage = lazy(() => import('./pages/Modelos').then((m) => ({ default: m.ModelPage })));

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Suspense fallback={<div className="empty">…</div>}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="materia" element={<MateriaList />} />
              <Route path="materia/:id" element={<TopicPage />} />
              <Route path="ejercicios" element={<EjerciciosList />} />
              <Route path="ejercicios/:id" element={<ExercisePage />} />
              <Route path="pauta" element={<PautaPage />} />
              <Route path="modelos" element={<ModelosList />} />
              <Route path="modelos/:id" element={<ModelPage />} />
              <Route path="ruidos" element={<RuidosPage />} />
              <Route path="ruidos/:id" element={<SoundPage />} />
              <Route path="estudio" element={<EstudioPage />} />
              <Route path="biblioteca" element={<BibliotecaPage />} />
              <Route path="biblioteca/:id" element={<RemoteItemPage />} />
              <Route path="buscar" element={<SearchPage />} />
              <Route path="favoritos" element={<FavoritosPage />} />
              <Route path="notas" element={<NotasPage />} />
              <Route path="ajustes" element={<AjustesPage />} />
              <Route path="setup" element={<SetupPage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </AppProvider>
  );
}
