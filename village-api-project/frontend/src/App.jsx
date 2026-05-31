import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import B2BDashboard from './pages/B2BDashboard';
import DemoClient from './pages/DemoClient';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/demo" />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/b2b/*" element={<B2BDashboard />} />
        <Route path="/demo" element={<DemoClient />} />
      </Routes>
    </Router>
  );
}

export default App;