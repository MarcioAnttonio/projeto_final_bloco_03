import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Manipulados from './pages/manipulados/Manipulados';
import Contato from './pages/contato/Contato';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="min-h-[5vh]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/manipulados" element={<Manipulados />} />
        <Route path="/contato" element={<Contato />} />

      </Routes>

      </div>
      <Footer />
    </BrowserRouter>
  );
}
export default App;