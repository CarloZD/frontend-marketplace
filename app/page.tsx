import Link from 'next/link';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products`, {
      cache: 'no-store',
    });
    
    if (!res.ok) return [];
    
    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Curated list of premium gradients for placeholders
const GRADIENTS = [
  'from-blue-600/10 to-indigo-600/10 dark:from-blue-500/20 dark:to-indigo-500/20',
  'from-purple-600/10 to-pink-600/10 dark:from-purple-500/20 dark:to-pink-500/20',
  'from-emerald-600/10 to-teal-600/10 dark:from-emerald-500/20 dark:to-teal-500/20',
  'from-rose-600/10 to-orange-600/10 dark:from-rose-500/20 dark:to-orange-500/20',
  'from-cyan-600/10 to-blue-600/10 dark:from-cyan-500/20 dark:to-blue-500/20',
];

export default async function HomePage() {
  const products = await getProducts();
  
  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden mb-16 bg-gradient-to-r from-blue-600 to-indigo-800 dark:from-blue-950 dark:to-indigo-900 text-white p-8 md:p-16 shadow-xl shadow-blue-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-md mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Conexión Establecida
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            Descubre Productos Exclusivos
          </h1>
          <p className="text-lg text-blue-100/90 mb-8 font-light">
            Bienvenido a ProductStore. Gestiona, filtra y compra con un diseño de alta gama e interacciones fluidas.
          </p>
          <div className="flex gap-4">
            <Link 
              href="#catalogo" 
              className="px-6 py-3 rounded-full bg-white text-blue-600 font-semibold hover:bg-blue-50 transition-all shadow-sm hover:scale-105 duration-200"
            >
              Explorar Catálogo
            </Link>
            <Link 
              href="/admin" 
              className="px-6 py-3 rounded-full bg-white/15 text-white font-medium hover:bg-white/25 transition-all duration-200 backdrop-blur-sm"
            >
              Ir al Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Catalog Section */}
      <div id="catalogo" className="scroll-mt-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">
              Nuestro Catálogo
            </h2>
            <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
              Todos los productos registrados en tiempo real.
            </p>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-800/80 shadow-sm">
            <div className="mx-auto w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-500 mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.008 1.24l.885 1.77a2.25 2.25 0 002.007 1.24h1.98a2.25 2.25 0 002.007-1.24l.885-1.77a2.25 2.25 0 012.007-1.24h3.86m-18 0h18" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-zinc-200 mb-1">Sin productos</h3>
            <p className="text-gray-500 dark:text-zinc-400 text-sm max-w-xs mx-auto">
              No hay productos disponibles actualmente en el servidor. ¡Dirígete a la sección Admin para registrar algunos!
            </p>
            <Link 
              href="/admin" 
              className="mt-6 inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
            >
              Agregar Producto
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => {
              const gradient = GRADIENTS[idx % GRADIENTS.length];
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group relative bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900/60 rounded-3xl overflow-hidden hover:shadow-xl dark:hover:shadow-black/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full shadow-sm"
                >
                  {/* Abstract Premium Visual Block instead of image */}
                  <div className={`w-full aspect-[16/10] bg-gradient-to-tr ${gradient} relative flex items-center justify-center border-b border-gray-100 dark:border-zinc-900/40`}>
                    <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-zinc-900/80 backdrop-blur text-gray-600 dark:text-zinc-300 border border-gray-200/55 dark:border-zinc-800/40">
                      ID: #{product.id}
                    </span>
                    <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300 select-none">
                      🛍️
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 mb-2 line-clamp-1">
                      {product.nombre}
                    </h3>
                    
                    {product.descripcion && (
                      <p className="text-gray-500 dark:text-zinc-400 text-sm line-clamp-2 mb-4 leading-relaxed flex-1">
                        {product.descripcion}
                      </p>
                    )}
                    {!product.descripcion && <div className="flex-1" />}

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50 dark:border-zinc-900/50">
                      <span className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                        S/ {typeof product.precio === 'number' ? product.precio.toFixed(2) : product.precio}
                      </span>
                      <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-blue-50 dark:bg-zinc-900 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
