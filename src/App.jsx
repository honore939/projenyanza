import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About'; // Import About hano
import NotFound from './pages/NotFound';

function App() {
  const [currentPage, setPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />;
      case 'about': return <About />; // Page ya About
      case 'services': return <Services />;
      case 'contact': return <div className="p-20 text-center font-bold text-2xl">Contact: info@abccompany.rw</div>;
      default: return <NotFound setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar setPage={setPage} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <footer className="bg-gray-100 border-t py-10 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-blue-700 font-bold mb-2">ABC COMPANY</p>
          <p className="text-gray-500 text-sm">Nyanza, Southern Province, Rwanda</p>
          <p className="text-gray-400 text-xs mt-4">© 2026 All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;