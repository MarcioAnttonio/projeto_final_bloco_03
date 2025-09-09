
import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <div className="bg-green-100 flex justify-center">
                <div className='container grid grid-cols-2 text-black'>
                    <div className="flex justify-center ">
                        <img
                            src="src/assets/amorfarma.png"
                            alt="Foto do pet Amora"
                            className='w-2/3 border-8 border-white rounded-lg border-solid border-black'
                        />
                    </div>
                    <div className="flex flex-col gap-1 items-center justify-center py-1">
                        <h2 className='text-2xl font-bold'>
                            Bem-vindo à Farmácia PetVida!
                        </h2>
                        <p className='text-sm'>
                            Manipulação veterinária de medicamentos sob medida para cães, gatos e animais exóticos. Cuidamos da saúde do seu pet com carinho, qualidade e responsabilidade.
                        </p>

                        <div className="flex justify-around gap-4">
                            <Link to="/manipulados" className='rounded text-green-500 border-black border-solid border-2 py-2 px-4 hover:bg-green-200 transition'>
                                Conheça nossos serviços
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home