import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import NewSimulation from './pages/NewSimulation';
import Results from './pages/Results';
import SavedProjects from './pages/SavedProjects';
import { SimulationProvider } from './context/SimulationContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <SimulationProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="new-simulation" element={<NewSimulation />} />
            <Route path="results/:simulationId" element={<Results />} />
            <Route path="projects" element={<SavedProjects />} />
          </Route>
        </Routes>
      </Router>
      <ToastContainer position="bottom-right" theme="dark" />
    </SimulationProvider>
  );
}

export default App;
