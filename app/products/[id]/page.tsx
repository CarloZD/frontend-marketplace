import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      cache: 'no-store',
    });
    
    if (!res.ok) return null;
    
    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProduct(id);
  
  if (!product) {
    notFound();
  }
  
  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Link
        href="/"
        className="group inline-flex items-center gap-2 mb-8 text-sm font-medium text-gray-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors"
      >
        <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Volver a productos
      </Link>
      
      {/* Detail Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900/60 rounded-3xl overflow-hidden p-8 md:p-12 shadow-sm">
        {/* Left Column: Visual Asset */}
        <div className="w-full aspect-[4/3] md:aspect-square bg-gradient-to-tr from-blue-600/10 to-indigo-600/10 dark:from-blue-500/25 dark:to-indigo-500/25 rounded-2xl flex items-center justify-center relative overflow-hidden border border-gray-100 dark:border-zinc-900/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-6 left-6 inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-zinc-900/95 backdrop-blur text-gray-600 dark:text-zinc-300 shadow-sm border border-gray-200/50 dark:border-zinc-800/40">
            ID: #{product.id}
          </span>
          <div className="text-8xl select-none animate-pulse">
            📦
          </div>
        </div>

        {/* Right Column: Information */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40 mb-4 uppercase tracking-wider">
              Disponible
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-zinc-50 mb-4 leading-tight">
              {product.nombre}
            </h1>
            
            <div className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-6">
              S/ {typeof product.precio === 'number' ? product.precio.toFixed(2) : product.precio}
            </div>
            
            {product.descripcion && (
              <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-2">
                  Descripción
                </h2>
                <p className="text-gray-600 dark:text-zinc-300 leading-relaxed text-base">
                  {product.descripcion}
                </p>
              </div>
            )}
          </div>

          <div className="pt-8 border-t border-gray-150 dark:border-zinc-900/60 mt-auto">
            <button className="w-full py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 duration-200">
              Comprar Ahora
            </button>
            <div className="text-center text-xs text-gray-400 dark:text-zinc-500 mt-4">
              Garantía de reembolso de 30 días incluida.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
