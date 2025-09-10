'use client'

import { useEffect, useState } from 'react'
import { recipes, type Recipe } from '@/data/recipes'
import RecipeCard from '@/components/RecipeCard'

type Props = {
  query: string
}

export default function SearchResults({ query }: Props) {
  const [results, setResults] = useState<Recipe[]>([])

  useEffect(() => {
    const filtered = recipes.filter(recipe =>
      recipe.title.toLowerCase().includes(query.toLowerCase())
    )
    setResults(filtered)
  }, [query])

  return (
    <div>
      <h2>Результаты поиска для &quot;{query}&quot;:</h2>
      <div className="grid">
        {results.length > 0 ? (
          results.map(recipe => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))
        ) : (
          <p>Ничего не найдено 😕</p>
        )}
      </div>
    </div>
  )
}
