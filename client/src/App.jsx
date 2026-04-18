import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CaseDetails from './pages/CaseDetails';
import Research from './pages/Research';
import Drafting from './pages/Drafting';
import HearingDocument from './pages/HearingDocument';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/case/:id" element={<CaseDetails />} />
            <Route path="/research" element={<Research />} />
            <Route path="/drafting" element={<Drafting />} />
            <Route path="/hearing-document" element={<HearingDocument />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;