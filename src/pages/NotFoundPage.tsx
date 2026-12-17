import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>
      <p className="mt-2 text-slate-600">Такой страницы нет. Проверьте адрес или перейдите в каталог.</p>
      <Link className="mt-4 inline-block text-indigo-700 underline" to="/">
        Перейти в каталог
      </Link>
    </section>
  )
}
