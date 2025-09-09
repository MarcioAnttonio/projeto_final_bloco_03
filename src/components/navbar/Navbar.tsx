
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-900 text-white p-2 flex justify-between items-center">
      <span className="font-bold text-xs">Farmácia PetVida</span>
      <ul className="flex gap-4 text-xs">
        <li><Link to="/" className="hover:underline">Início</Link></li>
        <li><Link to="/manipulados" className="hover:underline">Manipulados</Link></li>
        <li><Link to="/contato" className="hover:underline">Contato</Link></li>
      </ul>
    </nav>
  );
}
