
function Home() {
    return (
        <>
            <div className="bg-white flex justify-center">
                <div className='container grid grid-cols-2 text-black'>
                    <div className="flex justify-center ">
                        <img
                            src="/src/assets/amora.jpg"
                            alt="Foto do pet Amora"
                            className='w-2/3 border-8 border-white rounded-lg border-solid border-black'
                        />
                    </div>
                    <div className="flex flex-col gap-1 items-center justify-center py-1">
                        <h2 className='text-5xl font-bold'>
                            Bem-vindo à Farmácia PetVida!
                        </h2>
                        <p className='text-xl'>
                            Manipulação veterinária de medicamentos sob medida para cães, gatos e animais exóticos. Cuidamos da saúde do seu pet com carinho, qualidade e responsabilidade.
                        </p>

                        <div className="flex justify-around gap-4">
                            <div className='rounded text-white border-white border-solid border-2 py-2 px-4'>
                                Conheça nossos serviços
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home