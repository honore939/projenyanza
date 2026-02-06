import { useState } from 'react';

const Navbar = ({ setPage, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ['home', 'about', 'services', 'contact'];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <div className="text-xl font-bold text-blue-700">ABC COMPANY</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {links.map(link => (
              <button 
                key={link} 
                onClick={() => setPage(link)}
                className={`capitalize ${currentPage === link ? 'text-blue-600 font-bold' : 'text-gray-600 hover:text-blue-500'}`}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t px-4 py-2 flex flex-col space-y-2">
          {links.map(link => (
            <button 
              key={link} 
              onClick={() => { setPage(link); setIsOpen(false); }}
              className="text-left capitalize py-2 text-gray-600 border-b border-gray-100"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;