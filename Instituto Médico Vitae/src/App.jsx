import './index.css';
import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import TrustBar      from './components/TrustBar';
import Abordagem     from './components/Abordagem';
import Doutor        from './components/Doutor';
import Especialidades from './components/Especialidades';
import Divisor       from './components/Divisor';
import Consulta      from './components/Consulta';
import Depoimentos   from './components/Depoimentos';
import CtaFinal      from './components/CtaFinal';
import Footer        from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LgpdBanner    from './components/LgpdBanner';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Abordagem />
        <Doutor />
        <Especialidades />
        <Divisor />
        <Consulta />
        <Depoimentos />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppButton />
      <LgpdBanner />
    </>
  );
}

export default App;
