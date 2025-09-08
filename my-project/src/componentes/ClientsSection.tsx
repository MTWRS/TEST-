import React from 'react';

const ClientsSection: React.FC = () => {
  return (
    <section className="bg-gray-100 p-6">
      <h2 className="text-xl font-semibold text-green-800 mb-4">Nossos principais clientes</h2>
      <div className="flex space-x-4">
        <div className="w-16 h-16 bg-gray-300 rounded"></div> {/* AMP placeholder */}
        <div className="w-16 h-16 bg-gray-300 rounded"></div> {/* BNDES placeholder */}
        <div className="w-16 h-16 bg-gray-300 rounded"></div> {/* Eletrobras placeholder */}
        <div className="w-16 h-16 bg-gray-300 rounded"></div> {/* UFRJ placeholder */}
        <div className="w-16 h-16 bg-gray-300 rounded"></div> {/* Halliburton placeholder */}
      </div>
    </section>
  );
};

export default ClientsSection;