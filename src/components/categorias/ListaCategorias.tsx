import { useEffect, useState } from 'react';
import { getCategorias, updateCategoria, createCategoria } from '../../services/categoriaService';
import type { Categoria } from '../../models/Categoria';
import CardCategoria from './CardCategoria';
import FormCategoria from './FormCategoria';

const ListaCategorias = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');
  const [editando, setEditando] = useState<Categoria | null>(null);
  const [criando, setCriando] = useState(false);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const data = await getCategorias();
        setCategorias(data);
      } catch {
        setErro('Erro ao buscar categorias');
      } finally {
        setLoading(false);
      }
    };
    fetchCategorias();
  }, []);

  if (loading) return <p>Carregando categorias...</p>;
  if (erro) return <p className="text-red-500">{erro}</p>;





  const handleEdit = (categoria: Categoria) => {
    setEditando(categoria);
  };

  const handleUpdate = async (dados: { nome: string; descricao: string }) => {
    if (!editando) return;
    await updateCategoria(editando.id, dados);
    setCategorias((prev) => prev.map((cat) =>
      cat.id === editando.id ? { ...cat, ...dados } : cat
    ));
    setEditando(null);
  };

  // Função para criar nova categoria
  const handleCreate = async (dados: { nome: string; descricao: string }) => {
    const nova = await createCategoria(dados);
    setCategorias((prev) => [...prev, nova]);
    setCriando(false);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Botão flutuante no topo direito */}
      <button
        className="absolute top-0 right-0 mt-2 mr-2 bg-green-700 text-white px-4 py-2 rounded shadow hover:bg-green-800 z-10"
        onClick={() => { setCriando(true); setEditando(null); }}
        style={{ minWidth: '150px' }}
      >
        Cadastrar Categoria
      </button>

      {/* Formulário de criação */}
      {criando && (
        <FormCategoria
          onSubmit={handleCreate}
          onCancel={() => setCriando(false)}
        />
      )}

      {/* Lista de categorias */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
        {categorias.length === 0 ? (
          <p>Nenhuma categoria cadastrada.</p>
        ) : (
          categorias.map((categoria) => (
            editando && editando.id === categoria.id ? (
              <FormCategoria
                key={categoria.id}
                categoria={editando}
                onSubmit={handleUpdate}
                onCancel={() => setEditando(null)}
              />
            ) : (
              <CardCategoria
                key={categoria.id}
                categoria={categoria}
                onDelete={() => setCategorias((prev) => prev.filter((cat) => cat.id !== categoria.id))}
                onEdit={handleEdit}
              />
            )
          ))
        )}
      </div>
    </div>
  );
};

export default ListaCategorias;