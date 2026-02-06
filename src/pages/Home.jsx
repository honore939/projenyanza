import React from 'react';

const Home = () => {
  const youtubeUrl = "https://www.youtube.com/@Arasubizwahonore-y4z";

  return (
    <div className="animate-fade-in">
      <section className="relative bg-gray-900 text-white py-24 px-6 overflow-hidden min-h-[80vh] flex items-center">
        {/* Background Image Overlay */}
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          alt="Background"
        />
        
        <div className="relative max-w-7xl mx-auto text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Modernizing <span className="text-blue-400">ABC Company</span>
            </h1>
            <p className="text-lg mb-8 text-gray-300">
              Turimo guhindura isura y'ikoranabuhanga i Nyanza dukoresha ReactJS na Tailwind CSS. 
              Sura umuyoboro wacu wa YouTube kugira ngo umenye byinshi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* Iyi buto ikujyana kuri YouTube */}
              <a 
                href={youtubeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-bold transition flex items-center justify-center gap-2"
              >
                <span>Sura YouTube Yacu</span>
              </a>
              <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-bold transition">
                Contact Us
              </button>
            </div>
          </div>

          {/* Igice cy'ishusho - Aha nashyizemo ifoto ishobora gukandwa ikajya kuri YouTube */}
          <div className="lg:w-1/2 flex justify-center">
            <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" 
                alt="Coding Laptop" 
                className="rounded-xl shadow-2xl border-4 border-blue-500/30 w-full max-w-md group-hover:opacity-75 transition"
              />
              {/* Akamenyetso ka Play hejuru y'ifoto */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition">
                  <span className="text-2xl">▶</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;