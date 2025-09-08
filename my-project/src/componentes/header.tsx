import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-b from-gray-100 to-white p-6 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gray-300 rounded-full"></div> {/* Logo placeholder */}
        <div>
          <h1 className="text-2xl font-bold text-green-800">Fundação Coppetec</h1>
          <p className="text-sm text-gray-600">Planejamento e gestão de projetos na ciência, tecnologia e inovação</p>
        </div>
      </div>
      <div className="flex space-x-4">
        <button className="bg-white text-green-800 border border-green-800 px-4 py-2 rounded">Login</button>
        <button className="bg-green-800 text-white px-4 py-2 rounded">Contato</button>
      </div>
    </header>
  );
};

export default Header;