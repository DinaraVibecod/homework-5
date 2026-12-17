import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const [appliedQuery, setAppliedQuery] = useState('')
  const [formError, setFormError] = useState('')

  function handleSubmit() {
    const trimmed = query.trim()
    if (trimmed === '') {
      setFormError('Введите название товара')
      return
    }
    if (trimmed.length < 2) {
      setFormError('Введите минимум 2 символа')
      return
    }
    setFormError('')
    setAppliedQuery(trimmed)
  }

  const normalizedQuery = appliedQuery.toLowerCase()
  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery),
  )

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Каталог</h1>
      <SearchForm value={query} error={formError} onChange={setQuery} onSubmit={handleSubmit} />
      {status !== 'ready' && <RequestState status={status} />}
      {status === 'ready' && visibleProducts.length === 0 && (
        <p className="rounded-lg bg-white p-4 text-slate-700 shadow-sm">Ничего не найдено</p>
      )}
      {status === 'ready' && visibleProducts.length > 0 && (
        <ProductList
          products={visibleProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
