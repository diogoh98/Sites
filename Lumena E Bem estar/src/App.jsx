import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Sobre from './components/Sobre';
import Diferenciais from './components/Diferenciais';
import Servicos from './components/Servicos';
import ImagemAmbiente from './components/ImagemAmbiente';
import Depoimentos from './components/Depoimentos';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';
import FixedElements from './components/FixedElements';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Sobre />
        <Diferenciais />
        <Servicos />
        <ImagemAmbiente />
        <Depoimentos />
        <CTAFinal />
      </main>
      <Footer />
      <FixedElements />
    </>
  );
}

export default App;
