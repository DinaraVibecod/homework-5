import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()

  if (status !== 'ready') {
    return <RequestState status={status} />
  }

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-lg bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Товар не найден</h1>
        <p className="mt-2 text-slate-600">Товара с таким адресом нет в каталоге.</p>
        <Link className="mt-4 inline-block text-indigo-700 underline" to="/">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold break-words">{product.title}</h1>
      <p className="mt-2 text-slate-600">Категория: {product.category}</p>
      <p className="mt-2 text-xl font-bold">Цена: {product.price}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          className={
            isFavorite
              ? 'rounded-md border border-red-600 px-3 py-2 text-red-700 hover:bg-red-50'
              : 'rounded-md border border-indigo-600 px-3 py-2 text-indigo-700 hover:bg-indigo-50'
          }
          onClick={() => onToggleFavorite(product.id)}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
        <Link className="text-indigo-700 underline" to="/">
          Вернуться в каталог
        </Link>
      </div>
    </section>
  )
}
