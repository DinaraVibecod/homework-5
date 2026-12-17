import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Избранное</h1>
      {status !== 'ready' && <RequestState status={status} />}
      {status === 'ready' && favoriteProducts.length === 0 && (
        <p className="rounded-lg bg-white p-4 text-slate-700 shadow-sm">В избранном пока ничего нет</p>
      )}
      {status === 'ready' && favoriteProducts.length > 0 && (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
