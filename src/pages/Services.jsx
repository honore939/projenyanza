const Services = () => {
  const services = [
    { title: "Web Design", icon: "🌐" },
    { title: "Software Dev", icon: "💻" },
    { title: "IT Consulting", icon: "📊" },
    { title: "App Redesign", icon: "📱" }
  ];

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">Our Expertise</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-8 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition text-center">
            <div className="text-4xl mb-4">{s.icon}</div>
            <h3 className="font-bold text-xl mb-2">{s.title}</h3>
            <p className="text-gray-500 text-sm">Professional solutions tailored for your business needs.</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Services;