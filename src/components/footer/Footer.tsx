import { FacebookLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="w-full bg-green-900 text-white py-2 px-2 mt-auto">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        {/* Redes sociais e logo */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-bold text-xl tracking-wide">Farmácia PetVida</span>
          <div className="flex gap-8 mt-0">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-300 transition"><FacebookLogo size={32} weight="fill" /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-300 transition"><InstagramLogo size={32} weight="fill" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-300 transition"><LinkedinLogo size={32} weight="fill" /></a>
          </div>
        </div>
        {/* Informações de contato */}
        <div className="text-sm flex flex-col gap-1 items-center md:items-end">
          <p><strong>Endereço:</strong> Rua dos Pets, 123 - Centro, Cidade Exemplo - SP</p>
          <p><strong>Telefone:</strong> (11) 99999-8888</p>
          <p><strong>Email:</strong> contato@petvida.com.br</p>
        </div>
      </div>
      <div className="text-center text-xs text-green-200 mt-6">
        &copy; {new Date().getFullYear()} Farmácia PetVida - Manipulação Veterinária. Todos os direitos reservados.
      </div>
    </footer>
  );
}
