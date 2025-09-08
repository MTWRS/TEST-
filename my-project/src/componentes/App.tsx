import React from 'react';
import Header from './components/Header';
import SectionContent from './components/SectionContent';
import TransparencySection from './components/TransparencySection';
import ClientsSection from './components/ClientsSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const contentItems = [
    'Coppetec Online',
    'Plataforma de Tramitação',
    'Portal de Transparência',
    'Publicações e Análises',
    'Banco de Currículos',
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <SectionContent title="Saiba mais" items={contentItems} />
        <SectionContent title="Compromisso Socioambiental" items={['Item 1', 'Item 2']} />
        <SectionContent title="Transformação Digital" items={['Item 1', 'Item 2']} />
        <SectionContent title="Ética e Cibersegurança" items={['Item 1', 'Item 2']} />
        <TransparencySection />
        <ClientsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;