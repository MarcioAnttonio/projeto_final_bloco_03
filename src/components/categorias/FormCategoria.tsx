import { useState, useEffect } from 'react';
import type { Categoria } from '../../models/Categoria';

interface FormCategoriaProps {
  categoria?: Categoria;
  onSubmit: (categoria: { nome: string; descricao: string }) => Promise<void>;
  onCancel?: () => void;
}

const FormCategoria = ({ categoria, onSubmit, onCancel }: FormCategoriaProps) => {
  const [nome, setNome] = useState(categoria?.nome || '');
  const [descricao, setDescricao] = useState(categoria?.descricao || '');
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    setNome(categoria?.nome || '');
    setDescricao(categoria?.descricao || '');
  }, [categoria]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit({ nome, descricao });
      setMensagem(categoria ? 'Categoria atualizada com sucesso!' : 'Categoria cadastrada com sucesso!');
      if (!categoria) {
        setNome('');
        setDescricao('');
      }
    } catch {
      setMensagem('Erro ao salvar categoria.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-lg font-bold mb-2">{categoria ? 'Editar Categoria' : 'Nova Categoria'}</h2>
      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={e => setNome(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <textarea
        placeholder="Descrição"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <div className="flex gap-4 mt-2 w-full justify-center">
        <button
          type="submit"
          className="rounded w-32 h-12 font-semibold text-base shadow bg-green-700 hover:bg-green-800 text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 flex items-center justify-center"
        >
          {categoria ? 'Salvar' : 'Cadastrar'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded w-32 h-12 font-semibold text-base shadow bg-gray-400 hover:bg-gray-500 text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 flex items-center justify-center"
          >
            Cancelar
          </button>
        )}
      </div>
      {mensagem && <p className="text-center mt-2">{mensagem}</p>}
    </form>
  );
};

export default FormCategoria;
