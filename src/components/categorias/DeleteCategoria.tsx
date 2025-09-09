import { deleteCategoria } from '../../services/categoriaService';

interface DeleteCategoriaProps {
  id: number;
  onDelete: () => void;
}

const DeleteCategoria = ({ id, onDelete }: DeleteCategoriaProps) => {
  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja deletar esta categoria?')) {
      await deleteCategoria(id);
      onDelete();
    }
  };

  return (
    <button onClick={handleDelete} className="bg-red-600 text-white rounded p-1 mt-2">Deletar</button>
  );
};

export default DeleteCategoria;
