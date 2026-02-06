import React from 'react';

const About = () => {
  const youtubeUrl = "https://www.youtube.com/@Arasubizwahonore-y4z";

  return (
    <div className="animate-fade-in px-6 py-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Igice cy'ifoto - Nakosoye src kuko YouTube link idakora muri img tag */}
        <div className="relative group">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
            alt="ABC Company Team" 
            className="rounded-2xl shadow-xl transition-transform duration-500 group-hover:scale-105"
          />
          {/* Akabuto kagusunika kuri YouTube kaba hejuru y'ifoto */}
          <a 
            href={youtubeUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="bg-red-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
              Sura YouTube Yacu
            </div>
          </a>
        </div>

        {/* Igice cy'inyandiko */}
        <div>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">About ABC Company</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            ABC Company is a leading software development firm located in <strong>Nyanza District, Southern Province of Rwanda</strong>. 
            We specialize in creating high-quality digital solutions that empower local and international businesses.
          </p>

          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600 mb-6">
            <h3 className="font-bold text-blue-800 mb-2">Our Mission</h3>
            <p className="text-sm text-gray-700">
              To drive digital transformation in the Southern Province by providing modern, 
              user-friendly, and efficient software applications.
            </p>
          </div>

          <div className="flex gap-8 border-t border-gray-100 pt-6">
            <div className="text-center">
              <span className="block text-2xl font-bold text-blue-600">10+</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Projects</span>
            </div>
            <div className="text-center border-l border-gray-200 pl-8">
              <span className="block text-2xl font-bold text-blue-600">5+</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Years Exp</span>
            </div>
            {/* Nashizemo agace ka YouTube na hano kuri Stats */}
            <div className="text-center border-l border-gray-200 pl-8">
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="block text-2xl font-bold text-red-600">
                Live
              </a>
              <span className="text-xs text-gray-500 uppercase font-semibold">YouTube</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;