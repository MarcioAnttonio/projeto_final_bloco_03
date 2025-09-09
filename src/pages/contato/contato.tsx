
function Contato() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[30vh] bg-gradient-to-br from-green-50 to-green-100 text-green-900 py-8 px-2">
            <h2 className="text-4xl font-bold mb-2 tracking-tight">Contato</h2>
            <p className="text-lg max-w-2xl text-center mb-8">
                Fale conosco para tirar dúvidas, solicitar orçamentos ou agendar um atendimento para seu pet. Estamos prontos para ajudar!
            </p>
            <div className="flex flex-col md:flex-row gap-10 w-full max-w-5xl mb-10 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <img src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80" alt="Pessoa segurando um cão" className="rounded-xl shadow-xl border-4 border-green-200 w-64 h-48 object-cover" />
                    <div className="bg-green-100 rounded-lg p-4 shadow text-green-900 w-full max-w-xs mt-2 text-sm">
                        <p className="mb-1"><strong>Endereço:</strong> Rua dos Pets, 123 - Centro, Cidade Exemplo - SP</p>
                        <p className="mb-1"><strong>Telefone:</strong> (11) 99999-8888</p>
                        <p><strong>Email:</strong> contato@petvida.com.br</p>
                    </div>
                </div>
                <form className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md flex flex-col gap-4 border border-green-100">
                    <h3 className="text-2xl font-semibold mb-2 text-green-900">Envie uma mensagem</h3>
                    <input type="text" placeholder="Seu nome" className="border border-green-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" required />
                    <input type="email" placeholder="Seu e-mail" className="border border-green-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" required />
                    <textarea placeholder="Sua mensagem" className="border border-green-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" rows={4} required></textarea>
                    <button type="submit" className="bg-green-700 text-white rounded px-4 py-2 font-bold hover:bg-green-800 transition">Enviar</button>
                </form>
            </div>
            <div className="w-full max-w-2xl mt-4 bg-green-100 rounded-lg p-6 shadow-md text-green-900 flex flex-col items-center">
                <span className="font-semibold mb-2">Veja como chegar:</span>
                <iframe
                    title="Mapa PetVida"
                    src="https://www.google.com/maps?q=-23.55052,-46.633308&z=15&output=embed"
                    width="100%"
                    height="250"
                    style={{ border: 0, borderRadius: '0.5rem' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    );
}

export default Contato;
