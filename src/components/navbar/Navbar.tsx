
export default function Navbar() {
  return (
    <nav className="bg-green-900 text-white p-4 flex justify-between items-center">
      <span className="font-bold text-xl">Farmácia PetVida</span>
      <ul className="flex gap-4">
        <li><a href="#" className="hover:underline">Início</a></li>
        <li><a href="#" className="hover:underline">Manipulados</a></li>
        <li><a href="#" className="hover:underline">Contato</a></li>
      </ul>
    </nav>
  );
}
