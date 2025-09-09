
import ListaCategorias from '../../components/categorias/ListaCategorias';

function Categorias() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[20vh] bg-green-100 text-green-900">
      <h2 className="text-2xl font-bold mb-2 text-center">Categorias</h2>
      <p className="text-base text-center mb-6 max-w-xl mx-auto">
        Gerencie as categorias dos produtos manipulados para pets.
      </p>
      <ListaCategorias />
    </div>
  );
}

export default Categorias;