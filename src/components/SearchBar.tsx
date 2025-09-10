
'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    router.push(`/recipes/search?query=${query}`)
  }

  return (
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Поиск рецептов..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button type="submit">🔍</button>
    </form>
  )
}
