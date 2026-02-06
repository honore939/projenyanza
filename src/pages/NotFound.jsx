const NotFound = ({ setPage }) => (
  <div className="flex flex-col items-center justify-center py-24 text-center">
    <h1 className="text-8xl font-black text-gray-200">404</h1>
    <p className="text-xl text-gray-600 mt-4 mb-8">Oops! The page you are looking for does not exist.</p>
    <button onClick={() => setPage('home')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Back Home</button>
  </div>
);
export default NotFound;