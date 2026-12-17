import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold break-words">{product.title}</h3>
      <p className="mt-1 text-sm text-slate-600">Категория: {product.category}</p>
      <p className="mt-2 text-lg font-bold">Цена: {product.price}</p>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
        <Link className="text-indigo-700 underline" to={`/products/${product.id}`}>
          Подробнее
        </Link>
        <button
          type="button"
          className={
            isFavorite
              ? 'rounded-md border border-red-600 px-3 py-1 text-sm text-red-700 hover:bg-red-50'
              : 'rounded-md border border-indigo-600 px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-50'
          }
          onClick={() => onToggleFavorite(product.id)}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}
