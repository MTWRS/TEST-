import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p>Centro de Tecnologia - Cidade Universitária - Rio de Janeiro</p>
          <p>Tel: (21) 3938-0000</p>
        </div>
        <div>
          <form className="space-y-2">
            <input type="text" placeholder="Nome" className="w-full p-2 rounded" />
            <input type="email" placeholder="E-mail" className="w-full p-2 rounded" />
            <textarea placeholder="Mensagem" className="w-full p-2 rounded" rows={3}></textarea>
            <button className="bg-green-800 text-white px-4 py-2 rounded">Enviar</button>
          </form>
        </div>
      </div>
      <p className="text-center mt-4">© 2023 FUNDAÇÃO COPPETEC - CNPJ: 33.641.606/0001-80</p>
    </footer>
  );
};

export default Footer;