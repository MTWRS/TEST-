import React from 'react';

const SectionContent: React.FC<{ title: string; items: string[] }> = ({ title, items }) => {
  return (
    <section className="bg-gray-100 p-6">
      <h2 className="text-xl font-semibold text-green-800 mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {items.map((item, index) => (
          <div key={index} className="bg-white p-4 rounded shadow">
            <p className="text-gray-700">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionContent;