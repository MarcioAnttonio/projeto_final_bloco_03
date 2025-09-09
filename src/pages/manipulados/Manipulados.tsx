
function Manipulados() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[20vh] bg-green-100 text-green-900">
            <h2 className="text-2xl font-bold mb-2 text-center">Manipulados</h2>
            <p className="text-base text-center mb-6 max-w-xl mx-auto">
                Fórmulas personalizadas para pets, com qualidade e carinho.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1 w-full max-w-3xl mx-auto">
                {/* Sessão 1 */}
                <div className="bg-green-100 rounded-lg shadow-md p-1 flex flex-col items-center w-56 h-56 mx-auto">
                    <img src="https://place-puppy.com/images/d/d/a/8/d/dda8d2a8024b4cba173e77603f1937372be8a77c-09.jpg" alt="Manipulado para cães" className="rounded-full mb-2 w-20 h-20 object-cover" />
                    <h3 className="text-xs font-semibold mb-1">Manipulado Canino</h3>
                    <p className="text-center">Fórmulas saborizadas para facilitar a administração em cães de todos os portes.</p>
                </div>
                {/* Sessão 2 */}
                <div className="bg-green-100 rounded-lg shadow-md p-4 flex flex-col items-center w-56 h-56 mx-auto">
                    <img src="https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Manipulado para gatos" className="rounded-full mb-2 w-20 h-20 object-cover" />
                    <h3 className="text-xs font-semibold mb-1">Manipulado Felino</h3>
                    <p className="text-center">Medicamentos manipulados com aromas e sabores que agradam aos gatos.</p>
                </div>
                {/* Sessão 3 */}
                <div className="bg-green-100 rounded-lg shadow-md p-4 flex flex-col items-center w-56 h-56 mx-auto">
                    <img src="https://cdn.pixabay.com/photo/2024/02/24/22/33/ai-generated-8594827_1280.png" alt="Manipulado para exóticos" className="rounded-full mb-2 w-20 h-20 object-cover" />
                    <h3 className="text-xs font-semibold mb-1">Manipulado Exóticos</h3>
                    <p className="text-center">Soluções personalizadas para aves, répteis e pequenos mamíferos.</p>
                </div>
            </div>
            {/* Linha extra de cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1 w-full max-w-3xl mx-auto">
                {/* Sessão 4 */}
                <div className="bg-green-100 rounded-lg shadow-md p-4 flex flex-col items-center w-56 h-56 mx-auto">
                    <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=120&q=80" alt="Manipulado Líquido" className="rounded-full mb-2 w-20 h-20 object-cover" />
                    <h3 className="text-xs font-semibold mb-1">Manipulado Líquido</h3>
                    <p className="text-center text-sm">Soluções orais líquidas para pets com dificuldade de deglutição.</p>
                </div>
                {/* Sessão 5 */}
                <div className="bg-green-100 rounded-lg shadow-md p-4 flex flex-col items-center w-56 h-56 mx-auto">
                    <img src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=120&q=80" alt="Manipulado em Cápsulas" className="rounded-full mb-2 w-20 h-20 object-cover" />
                    <h3 className="text-xs font-semibold mb-1">Manipulado em Cápsulas</h3>
                    <p className="text-center text-sm">Cápsulas personalizadas para dosagem precisa e fácil administração.</p>
                </div>
                {/* Sessão 6 */}
                <div className="bg-green-100 rounded-lg shadow-md p-4 flex flex-col items-center w-56 h-56 mx-auto">
                    <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=120&q=80" alt="Manipulado Dermatológico" className="rounded-full mb-2 w-20 h-20 object-cover" />
                    <h3 className="text-xs font-semibold mb-1">Manipulado Dermatológico</h3>
                    <p className="text-center text-sm">Pomadas e loções para cuidados dermatológicos de cães e gatos.</p>
                </div>
            </div>
        </div>
    );
}

export default Manipulados;
