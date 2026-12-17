import type { LoadStatus } from '../types'

interface RequestStateProps {
  status: Exclude<LoadStatus, 'ready'>
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p className="rounded-lg bg-white p-4 text-slate-700 shadow-sm">Загрузка товаров…</p>
  }

  return (
    <p className="rounded-lg bg-red-50 p-4 font-medium text-red-700 shadow-sm" role="alert">
      Не удалось загрузить товары
    </p>
  )
}
