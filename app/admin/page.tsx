'use client';

import { useState, useEffect } from 'react';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    descripcion: '',
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data: ApiResponse<Product[]> = await res.json();
      if (data.success) setProducts(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId
      ? `${API_URL}/products/${editingId}`
      : `${API_URL}/products`;
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          precio: parseFloat(formData.precio),
          descripcion: formData.descripcion || undefined,
        }),
      });

      if (res.ok) {
        setFormData({ nombre: '', precio: '', descripcion: '' });
        setEditingId(null);
        fetchProducts();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nombre: product.nombre,
      precio: product.precio.toString(),
      descripcion: product.descripcion || '',
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) return;

    try {
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) fetchProducts();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCancel = () => {
    setFormData({ nombre: '', precio: '', descripcion: '' });
    setEditingId(null);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-64 bg-gray-200 dark:bg-zinc-800 rounded-lg" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="h-[400px] bg-gray-200 dark:bg-zinc-800 rounded-2xl" />
            <div className="lg:col-span-2 h-[400px] bg-gray-200 dark:bg-zinc-800 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-zinc-50">
            Administración de Productos
          </h1>
          <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
            Crea, edita, actualiza o elimina productos en el catálogo de la tienda.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Container */}
        <div className="bg-white dark:bg-zinc-950 border border-gray-150 dark:border-zinc-900/60 rounded-2xl p-6 shadow-sm h-fit">
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${editingId ? 'bg-amber-500' : 'bg-blue-600'}`} />
            {editingId ? 'Editar Producto' : 'Crear Producto'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-1.5">
                Nombre del Producto
              </label>
              <input
                type="text"
                required
                placeholder="Ej: Smartwatch Xiaomi Mi Band 9"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-1.5">
                Precio (S/)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  S/
                </span>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="0.00"
                  value={formData.precio}
                  onChange={(e) =>
                    setFormData({ ...formData, precio: e.target.value })
                  }
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-1.5">
                Descripción
              </label>
              <textarea
                value={formData.descripcion}
                onChange={(e) =>
                  setFormData({ ...formData, descripcion: e.target.value })
                }
                placeholder="Describe brevemente el producto..."
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              />
            </div>
            
            <div className="flex gap-2 pt-2 border-t border-gray-50 dark:border-zinc-900/50">
              <button
                type="submit"
                className={`flex-1 text-white py-2.5 rounded-full font-bold transition-all shadow-sm active:scale-98 text-sm ${
                  editingId 
                    ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/10' 
                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/10'
                }`}
              >
                {editingId ? 'Actualizar' : 'Crear'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2.5 border border-gray-200 dark:border-zinc-800 rounded-full hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors text-gray-600 dark:text-zinc-300 font-semibold text-sm"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table Container */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-zinc-950 border border-gray-150 dark:border-zinc-900/60 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/75 dark:bg-zinc-900/50 border-b border-gray-100 dark:border-zinc-800/80">
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
                      Precio
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider text-right">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-zinc-900">
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-6 py-12 text-center text-sm text-gray-500 dark:text-zinc-400">
                        <div className="text-4xl mb-2">🏷️</div>
                        No hay productos registrados en el catálogo.
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/30 transition-colors group">
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                          {product.nombre}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-zinc-300 font-medium">
                          S/ {typeof product.precio === 'number' ? product.precio.toFixed(2) : product.precio}
                        </td>
                        <td className="px-6 py-4 text-sm text-right font-medium">
                          <button
                            onClick={() => handleEdit(product)}
                            className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors mr-3"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
