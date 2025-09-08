import React from 'react';

const TransparencySection: React.FC = () => {
  return (
    <section className="bg-gray-200 p-6">
      <h2 className="text-xl font-semibold text-blue-800 mb-4">Transparência</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-medium text-blue-600">Custo Diretos dos Projetos</h3>
          <p className="text-gray-700">Recursos apresentados dos projetos de CPI...</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-medium text-blue-600">Emendas Parlamentares</h3>
          <p className="text-gray-700">Detalhamento das emendas aplicadas...</p>
        </div>
      </div>
    </section>
  );
};

export default TransparencySection;