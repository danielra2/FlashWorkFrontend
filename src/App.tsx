import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MarketingPage from './pages/marketing/MarketingPage';
import RegisterPage from './pages/auth/RegisterPage'; // Importă pagina de înregistrare

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MarketingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<div>Pagina Login (In lucru)</div>} />
        {/* Aici vor veni rutele protejate după login */}
      </Routes>
    </Router>
  );
}

export default App;