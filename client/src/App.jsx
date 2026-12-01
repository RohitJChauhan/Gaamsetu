import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Updates from './pages/Updates';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Updates />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <footer className="footer">
        GaamSetu is for information only. Always verify details on the official
        website or at your local office.
      </footer>
    </>
  );
}