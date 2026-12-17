import type { FormEvent } from 'react'

interface SearchFormProps {
  value: string
  error: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export default function SearchForm({ value, error, onChange, onSubmit }: SearchFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="rounded-lg bg-white p-4 shadow-sm" onSubmit={handleSubmit} noValidate>
      <label className="block font-medium" htmlFor="search">
        Поиск по названию
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="search"
          type="text"
          className="w-full min-w-0 rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
          placeholder="Например, phone"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error !== ''}
          aria-describedby="search-error"
        />
        <button
          type="submit"
          className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-600"
        >
          Найти
        </button>
      </div>
      <p id="search-error" className="mt-2 min-h-6 text-sm text-red-700" role="alert">
        {error}
      </p>
    </form>
  )
}
