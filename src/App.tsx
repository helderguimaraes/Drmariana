import ComoFunciona from './components/ComoFunciona'
import Contato from './components/Contato'
import Depoimentos from './components/Depoimentos'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import IlustracaoAnimada from './components/IlustracaoAnimada'
import Servicos from './components/Servicos'
import Sobre from './components/Sobre'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <IlustracaoAnimada />
        <Sobre />
        <Servicos />
        <ComoFunciona />
        <Depoimentos />
        <Faq />
        <Contato />
      </main>
      <Footer />
    </div>
  )
}
