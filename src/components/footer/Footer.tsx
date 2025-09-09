import { FacebookLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="w-full bg-green-900 text-white p-4 text-center mt-auto flex flex-col items-center gap-2">
      <div className="flex gap-4 justify-center mb-2">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FacebookLogo size={28} weight="fill" /></a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><InstagramLogo size={28} weight="fill" /></a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><LinkedinLogo size={28} weight="fill" /></a>
      </div>
      <p>&copy; {new Date().getFullYear()} Farmácia PetVida - Manipulação Veterinária. Todos os direitos reservados.</p>
    </footer>
  );
}
