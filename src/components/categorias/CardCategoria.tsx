import type { Categoria } from '../../models/Categoria';
import DeleteCategoria from './DeleteCategoria';

interface CardCategoriaProps {
  categoria: Categoria;
  onDelete?: () => void;
  onEdit?: (categoria: Categoria) => void;
}

const CardCategoria = ({ categoria, onDelete, onEdit }: CardCategoriaProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center w-64 h-52 mx-auto border border-green-200">
      <h3 className="text-lg font-semibold mb-2 text-green-900">{categoria.nome}</h3>
      <p className="text-gray-700 text-center">{categoria.descricao}</p>
      <div className="flex gap-5 mt- w-2 h-8 justify-center items-center ">
        <button
          onClick={() => onEdit && onEdit(categoria)}
          className="bg-yellow-500 text-white rounded w-20 h-8 flex items-center justify-center font-semibold text-base shadow hover:bg-yellow-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          Editar
        </button>
        {onDelete && (
          <div className="w-24 h-12 flex items-center justify-center">
            <DeleteCategoria id={categoria.id} onDelete={onDelete} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CardCategoria;
