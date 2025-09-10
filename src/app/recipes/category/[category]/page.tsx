

import { recipes } from '@/data/recipes'
import RecipeCard from '@/components/RecipeCard'
import CategoryMenu from '@/components/CategoryMenu'

type Props = {
  params: {
    category: string
  }
}

export default function CategoryPage({ params }: Props) {
  const filtered = recipes.filter(r => r.category === params.category)

  return (
    <div>
      <h1>Категория: {params.category}</h1>
      <CategoryMenu activeCategory={params.category} />
      <div className="grid">
        {filtered.map(recipe => (
          <RecipeCard key={recipe.slug} recipe={recipe} />
        ))}
      </div>
    </div>
  )
}
